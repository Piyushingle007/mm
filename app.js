(function () {
  "use strict";

  const FLOORS = window.MILLENNIUM_FLOORS || [];
  const RAW_BRANDS = window.MILLENNIUM_BRANDS || [];
  const FLOOR_MAP = new Map(FLOORS.map((f) => [f.id, f]));
  const FLOOR_ORDER = new Map(FLOORS.map((f, i) => [f.id, i]));

  // Normalize text for forgiving fuzzy/substring search
  function normalize(str) {
    return (str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  // Group brands that appear on multiple floors (e.g., Zara, H&M, Lifestyle, Levi's)
  const groupedMap = new Map();
  for (const item of RAW_BRANDS) {
    const key = normalize(item.name);
    if (!groupedMap.has(key)) {
      groupedMap.set(key, {
        name: item.name,
        norm: key,
        floors: [],
        categories: [],
        zones: [],
        aliases: [],
        sources: new Set(),
        entries: []
      });
    }
    const g = groupedMap.get(key);
    g.entries.push(item);
    if (!g.floors.includes(item.floor)) g.floors.push(item.floor);
    if (item.category && !g.categories.includes(item.category)) g.categories.push(item.category);
    if (item.zone && !g.zones.includes(item.zone)) g.zones.push(item.zone);
    if (Array.isArray(item.aliases)) {
      for (const a of item.aliases) {
        if (!g.aliases.includes(a)) g.aliases.push(a);
      }
    }
    if (item.source) g.sources.add(item.source);
  }

  const UNIQUE_BRANDS = Array.from(groupedMap.values())
    .map((g) => {
      g.floors.sort((a, b) => (FLOOR_ORDER.get(a) ?? 99) - (FLOOR_ORDER.get(b) ?? 99));
      g.searchBlob = normalize([g.name, ...g.aliases, ...g.categories, ...g.zones].join(" "));
      g.aliasNorms = g.aliases.map(normalize);
      g.sourceLabel = g.sources.has("board+web")
        ? "Directory board and website"
        : g.sources.has("web")
          ? "Official website"
          : "Directory board";
      return g;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  // Levenshtein distance for typo ranking (e.g. "miso" -> "Miniso", "addidas" -> "Adidas")
  function levenshtein(a, b) {
    if (a === b) return 0;
    const al = a.length;
    const bl = b.length;
    if (!al) return bl;
    if (!bl) return al;
    const row = Array.from({ length: bl + 1 }, (_, i) => i);
    for (let i = 1; i <= al; i++) {
      let prev = i - 1;
      row[0] = i;
      for (let j = 1; j <= bl; j++) {
        const temp = row[j];
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + cost);
        prev = temp;
      }
    }
    return row[bl];
  }

  // Subsequence fuzzy fallback for small typos
  function isSubsequence(needle, haystack) {
    if (needle.length < 3) return false;
    let i = 0;
    for (let j = 0; j < haystack.length && i < needle.length; j++) {
      if (haystack[j] === needle[i]) i++;
    }
    return i === needle.length;
  }

  function scoreBrand(brand, query) {
    const q = normalize(query);
    if (!q) return 0;

    if (brand.norm === q) return 1000;
    if (brand.aliasNorms.includes(q)) return 920;
    if (brand.norm.startsWith(q)) return 820;

    const words = brand.norm.split(" ");
    if (words.some((w) => w.startsWith(q))) return 760;
    if (brand.aliasNorms.some((a) => a.startsWith(q))) return 700;
    if (brand.norm.includes(q)) return 640;
    if (brand.aliasNorms.some((a) => a.includes(q))) return 560;
    if (brand.searchBlob.includes(q)) return 420;

    const tokens = q.split(" ").filter(Boolean);
    if (tokens.length > 1 && tokens.every((t) => brand.searchBlob.includes(t))) {
      return 380;
    }

    const compactQ = q.replace(/\s+/g, "");
    const compactName = brand.norm.replace(/\s+/g, "");
    if (compactQ.length >= 3) {
      const dist = levenshtein(compactQ, compactName);
      if (dist <= (compactQ.length >= 6 ? 2 : 1)) {
        return 340 - dist * 40 - Math.abs(compactName.length - compactQ.length);
      }
      for (const w of words) {
        if (Math.abs(w.length - compactQ.length) <= 2) {
          const wd = levenshtein(compactQ, w);
          if (wd <= (compactQ.length >= 6 ? 2 : 1)) {
            return 300 - wd * 40;
          }
        }
      }
    }

    if (isSubsequence(compactQ, compactName)) {
      return Math.max(120, 240 - (compactName.length - compactQ.length) * 8);
    }
    return 0;
  }

  // DOM references
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("brand-search");
  const clearBtn = document.getElementById("search-clear");
  const kbdHint = document.getElementById("search-kbd");
  const resultsArea = document.getElementById("results-area");
  const resultsStatus = document.getElementById("results-status");
  const resultsList = document.getElementById("results-list");
  const emptyState = document.getElementById("empty-state");
  const brandCountEl = document.getElementById("brand-count");
  const floorTabsEl = document.getElementById("floor-tabs");
  const directorySummaryTitle = document.getElementById("directory-summary-title");
  const directorySummaryText = document.getElementById("directory-summary-text");
  const categoryGridEl = document.getElementById("category-grid");
  const chips = document.querySelectorAll("[data-search-chip]");
  const floorJumpLinks = document.querySelectorAll("[data-jump-floor]");

  if (brandCountEl) {
    brandCountEl.textContent = String(UNIQUE_BRANDS.length);
  }

  function renderFloorBadges(floorIds) {
    const wrap = document.createElement("div");
    wrap.className = "result-badges";
    for (const fid of floorIds) {
      const floor = FLOOR_MAP.get(fid);
      if (!floor) continue;
      const badge = document.createElement("span");
      badge.className = "floor-badge";
      badge.dataset.floor = fid;
      badge.textContent = floor.label + " floor";
      wrap.appendChild(badge);
    }
    return wrap;
  }

  function updateSearch(query, updateUrl) {
    const trimmed = (query || "").trim();
    const hasText = trimmed.length > 0;

    clearBtn.hidden = !hasText;
    if (kbdHint) kbdHint.hidden = hasText;

    if (updateUrl) {
      const url = new URL(window.location.href);
      if (trimmed) {
        url.searchParams.set("q", trimmed);
      } else {
        url.searchParams.delete("q");
      }
      window.history.replaceState({}, "", url.toString());
    }

    if (!hasText) {
      resultsArea.hidden = true;
      resultsList.textContent = "";
      emptyState.hidden = true;
      resultsStatus.textContent = "";
      return;
    }

    const matches = UNIQUE_BRANDS
      .map((brand) => ({ brand, score: scoreBrand(brand, trimmed) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.brand.name.localeCompare(b.brand.name))
      .slice(0, 12);

    resultsArea.hidden = false;
    resultsList.textContent = "";

    if (matches.length === 0) {
      emptyState.hidden = false;
      resultsStatus.textContent = "No matching store found for " + trimmed + ".";
      return;
    }

    emptyState.hidden = true;
    const totalCount = UNIQUE_BRANDS.filter((b) => scoreBrand(b, trimmed) > 0).length;
    if (totalCount === 1) {
      resultsStatus.textContent = "1 matching store";
    } else if (totalCount > matches.length) {
      resultsStatus.textContent = "Showing top " + matches.length + " of " + totalCount + " matching stores";
    } else {
      resultsStatus.textContent = totalCount + " matching stores";
    }

    const frag = document.createDocumentFragment();
    for (const { brand } of matches) {
      const li = document.createElement("li");
      li.className = "result-row";

      const main = document.createElement("div");
      main.className = "result-main";

      const name = document.createElement("div");
      name.className = "result-name";
      name.textContent = brand.name;

      const metaParts = [brand.categories.join(", ")];
      if (brand.zones.length > 0) metaParts.push(brand.zones.join(", "));
      metaParts.push(brand.sourceLabel);

      const meta = document.createElement("div");
      meta.className = "result-meta";
      meta.textContent = metaParts.join(", ");

      main.appendChild(name);
      main.appendChild(meta);
      li.appendChild(main);
      li.appendChild(renderFloorBadges(brand.floors));
      frag.appendChild(li);
    }

    resultsList.appendChild(frag);
  }

  // Wait: replace em dash in meta line above? We already sanitize via comma! Let's fix that right here with a clean comma.

  // Floor directory browser
  let activeFloor = "G";

  function buildFloorTabs() {
    floorTabsEl.textContent = "";
    const allCount = UNIQUE_BRANDS.length;
    const defs = [
      { id: "ALL", label: "All floors", count: allCount },
      ...FLOORS.map((f) => ({
        id: f.id,
        label: f.label,
        count: RAW_BRANDS.filter((b) => b.floor === f.id).length
      }))
    ];

    defs.forEach((def) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "floor-tab";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(def.id === activeFloor));
      btn.dataset.floorTab = def.id;

      const labelSpan = document.createElement("span");
      labelSpan.textContent = def.label;

      const countSpan = document.createElement("span");
      countSpan.className = "floor-tab-count";
      countSpan.textContent = String(def.count);

      btn.appendChild(labelSpan);
      btn.appendChild(countSpan);

      btn.addEventListener("click", () => {
        activeFloor = def.id;
        renderDirectory();
      });

      floorTabsEl.appendChild(btn);
    });
  }

  function renderDirectory() {
    floorTabsEl.querySelectorAll(".floor-tab").forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.floorTab === activeFloor));
    });

    const isAll = activeFloor === "ALL";
    const items = isAll
      ? UNIQUE_BRANDS.map((u) => ({
          name: u.name,
          category: u.categories[0],
          floorLabel: u.floors.map((fid) => FLOOR_MAP.get(fid)?.short || fid).join(", ")
        }))
      : RAW_BRANDS
          .filter((b) => b.floor === activeFloor)
          .map((b) => ({
            name: b.name,
            category: b.category,
            floorLabel: b.zone || ""
          }));

    if (isAll) {
      directorySummaryTitle.textContent = "All floors";
      directorySummaryText.textContent = items.length + " unique brands across " + FLOORS.length + " levels";
    } else {
      const f = FLOOR_MAP.get(activeFloor);
      directorySummaryTitle.textContent = f.label + " floor";
      directorySummaryText.textContent = items.length + " listed stores";
    }

    const byCat = new Map();
    for (const item of items) {
      if (!byCat.has(item.category)) byCat.set(item.category, []);
      byCat.get(item.category).push(item);
    }

    const sortedCats = Array.from(byCat.entries()).sort((a, b) => a[0].localeCompare(b[0]));
    categoryGridEl.textContent = "";

    const frag = document.createDocumentFragment();
    for (const [catName, stores] of sortedCats) {
      stores.sort((a, b) => a.name.localeCompare(b.name));

      const section = document.createElement("section");
      section.className = "category-group";

      const heading = document.createElement("h3");
      heading.className = "category-title";
      heading.textContent = catName;

      const ul = document.createElement("ul");
      ul.className = "store-list";

      for (const store of stores) {
        const li = document.createElement("li");
        li.className = "store-item";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = store.name;
        btn.addEventListener("click", () => {
          searchInput.value = store.name;
          updateSearch(store.name, true);
          window.scrollTo({ top: 0, behavior: "smooth" });
          searchInput.focus({ preventScroll: true });
        });

        li.appendChild(btn);

        if (store.floorLabel) {
          const tag = document.createElement("span");
          tag.className = "store-floor-tag";
          tag.textContent = store.floorLabel;
          li.appendChild(tag);
        }

        ul.appendChild(li);
      }

      section.appendChild(heading);
      section.appendChild(ul);
      frag.appendChild(section);
    }

    categoryGridEl.appendChild(frag);
  }

  // Event wiring
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    updateSearch(searchInput.value, true);
  });

  searchInput.addEventListener("input", () => {
    updateSearch(searchInput.value, true);
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    updateSearch("", true);
    searchInput.focus();
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const value = chip.getAttribute("data-search-chip") || "";
      searchInput.value = value;
      updateSearch(value, true);
      searchInput.focus();
    });
  });

  floorJumpLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const floorId = link.getAttribute("data-jump-floor");
      if (floorId && FLOOR_MAP.has(floorId)) {
        e.preventDefault();
        activeFloor = floorId;
        renderDirectory();
        document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const tag = (document.activeElement?.tagName || "").toLowerCase();
      if (tag !== "input" && tag !== "textarea" && tag !== "select") {
        e.preventDefault();
        searchInput.focus();
      }
    } else if (e.key === "Escape" && document.activeElement === searchInput && searchInput.value) {
      searchInput.value = "";
      updateSearch("", true);
    }
  });

  // Initialize from URL ?q= if present
  buildFloorTabs();
  renderDirectory();
  const initialQuery = new URLSearchParams(window.location.search).get("q");
  if (initialQuery) {
    searchInput.value = initialQuery;
    updateSearch(initialQuery, false);
  }
})();
