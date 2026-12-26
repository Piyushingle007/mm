/* Phoenix Mall of the Millennium (Wakad, Pune) directory dataset
 * Reconciled from:
 *   1. Two uploaded kiosk directory board photos
 *   2. Official website /brands directory (241 retail & entertainment listings)
 *   3. Official website /dine directory (65 dining listings, deduplicated per floor)
 *
 * Verified on December 26, 2026 via interactive browser inspection of
 * https://www.mallofthemillennium.com/brands and /dine.
 */

window.MILLENNIUM_FLOORS = [
  { id: "G", label: "Ground", short: "G", description: "Anchors, everyday fashion, jewellery, footwear, sports, optics and luggage" },
  { id: "UG", label: "Upper Ground", short: "UG", description: "Luxury & bridge-to-luxury fashion, watches, beauty, electronics and cafés" },
  { id: "1", label: "First", short: "1F", description: "International apparel, men’s and women’s fashion, accessories, cosmetics and Croma" },
  { id: "2", label: "Second", short: "2F", description: "Ethnic wear, kids, home décor, Crossword, Reliance Digital and cafés" },
  { id: "3", label: "Third", short: "3F", description: "Oasis Food Court, Gourmet Village, Eclectic Village, INOX, Hamleys, Funcity and Timezone" },
  { id: "4", label: "Fourth", short: "4F", description: "Barbeque Nation, P-52 Ice Skating Arena and Virtual World" }
];

window.MILLENNIUM_BRANDS = [
  // ── GROUND FLOOR ────────────────────────────────────────────────────
  // Dining (official /dine: 4 unique)
  { name: "Harley's Fine Baking", floor: "G", category: "Cafés & Food", zone: "Unit G-61A", source: "board+web", aliases: ["harleys", "harley", "cakes", "medovik"] },
  { name: "Starbucks", floor: "G", category: "Cafés & Food", source: "board+web", aliases: ["coffee"] },
  { name: "Tea Post", floor: "G", category: "Cafés & Food", source: "board+web", aliases: ["the tea post", "chai", "tea"] },
  { name: "Third Wave Coffee", floor: "G", category: "Cafés & Food", source: "board+web", aliases: ["coffee", "twc"] },

  // Retail (official /brands: 66 unique + board-only entries)
  { name: "Azorte", floor: "G", category: "Department Stores", source: "board+web", aliases: ["reliance azorte"] },
  { name: "Lifestyle", floor: "G", category: "Department Stores", source: "board+web" },
  { name: "Pantaloons", floor: "G", category: "Department Stores", source: "board+web" },
  { name: "Shoppers Stop", floor: "G", category: "Department Stores", source: "board" },

  { name: "Being Human", floor: "G", category: "Denim & Casualwear", source: "board+web" },
  { name: "Jockey", floor: "G", category: "Denim & Casualwear", source: "board+web", aliases: ["innerwear"] },
  { name: "Pepe Jeans", floor: "G", category: "Denim & Casualwear", source: "board+web", aliases: ["pepe", "jeans"] },
  { name: "Spykar", floor: "G", category: "Denim & Casualwear", source: "board+web", aliases: ["jeans"] },
  { name: "The Souled Store", floor: "G", category: "Denim & Casualwear", source: "board+web", aliases: ["souled store", "tss"] },
  { name: "United Colors of Benetton", floor: "G", category: "Denim & Casualwear", source: "board+web", aliases: ["ucb", "benetton"] },

  { name: "Blackberrys", floor: "G", category: "Men's Fashion", source: "board+web", aliases: ["blackberry"] },
  { name: "ColorPlus", floor: "G", category: "Men's Fashion", source: "board+web", aliases: ["color plus"] },
  { name: "Flying Machine", floor: "G", category: "Men's Fashion", source: "board+web" },
  { name: "LP Sports", floor: "G", category: "Men's Fashion", source: "board", aliases: ["louis philippe sports"] },
  { name: "Mufti", floor: "G", category: "Men's Fashion", source: "board+web" },
  { name: "Park Avenue", floor: "G", category: "Men's Fashion", source: "board+web" },
  { name: "Peter England", floor: "G", category: "Men's Fashion", source: "board+web" },
  { name: "The Collection", floor: "G", category: "Men's Fashion", source: "board+web" },
  { name: "The Raymond Shop", floor: "G", category: "Men's Fashion", source: "board+web", aliases: ["raymond"] },

  { name: "Aretto", floor: "G", category: "Foot Fashion", source: "board+web", aliases: ["kids shoes"] },
  { name: "Bata", floor: "G", category: "Foot Fashion", source: "board+web", aliases: ["shoes"] },
  { name: "Crocs", floor: "G", category: "Foot Fashion", source: "board+web", aliases: ["clogs", "footwear"] },
  { name: "FitFlop", floor: "G", category: "Foot Fashion", source: "board+web", aliases: ["fit flop"] },
  { name: "Hush Puppies", floor: "G", category: "Foot Fashion", source: "board+web" },
  { name: "Metro", floor: "G", category: "Foot Fashion", source: "board+web", aliases: ["metro shoes"] },
  { name: "Woodland", floor: "G", category: "Foot Fashion", source: "board+web" },
  { name: "Xtep", floor: "G", category: "Sports", source: "web", aliases: ["running shoes", "sportswear"] },

  { name: "Neroli Spa", floor: "G", category: "Spa & Salons", source: "board", aliases: ["spa", "wellness"] },
  { name: "King Koil", floor: "G", category: "Home & Sleep", zone: "Unit G-27", source: "board+web", aliases: ["mattress", "sleep"] },

  { name: "Babyshop", floor: "G", category: "Kids & Entertainment", source: "board+web", aliases: ["baby shop", "kids"] },
  { name: "Play & Learn", floor: "G", category: "Kids & Entertainment", source: "board+web", aliases: ["play n learn", "play and learn", "toys"] },

  { name: "Adidas", floor: "G", category: "Sports", source: "board+web", aliases: ["shoes", "sportswear"] },
  { name: "Asics", floor: "G", category: "Sports", source: "board+web", aliases: ["running shoes"] },
  { name: "Columbia Sports", floor: "G", category: "Sports", source: "board+web", aliases: ["columbia"] },
  { name: "New Balance", floor: "G", category: "Sports", source: "board+web", aliases: ["nb", "sneakers"] },
  { name: "Puma", floor: "G", category: "Sports", source: "board+web" },
  { name: "Reebok", floor: "G", category: "Sports", source: "board+web" },
  { name: "Skechers", floor: "G", category: "Sports", source: "board+web", aliases: ["sketchers"] },

  { name: "BlueStone", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["blue stone", "jewellery"] },
  { name: "C.S. Jewels", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["cs jewels", "chandukaka saraf"] },
  { name: "Firefly Diamonds", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["firefly"] },
  { name: "G-Shock by Casio", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["g shock", "casio", "gshock", "watches"] },
  { name: "Gargi by P.N.G.", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["gargi", "png", "pn gadgil", "gargi by p n gadgil and sons"] },
  { name: "Giva", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["silver jewellery"] },
  { name: "Helios & World of Titan", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["helios", "helios by titan world", "titan", "world of titan", "watches"] },
  { name: "Indriya", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["aditya birla jewellery"] },
  { name: "Just In Time", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["jit", "watches"] },
  { name: "Kisna Diamond & Gold Jewellery", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["kisna", "kisna diamonds"] },
  { name: "Malabar Gold", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["malabar gold and diamonds"] },
  { name: "Mia by Tanishq", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["mia", "tanishq"] },
  { name: "ORRA", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["orra"] },
  { name: "Reliance Jewels", floor: "G", category: "Jewellery & Watches", source: "board+web" },
  { name: "Reva Diamonds", floor: "G", category: "Jewellery & Watches", source: "board+web" },
  { name: "Senco Gold and Diamonds", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["senco", "senco gold"] },
  { name: "Solitario", floor: "G", category: "Jewellery & Watches", source: "board+web", aliases: ["diamonds"] },
  { name: "Tanishq", floor: "G", category: "Jewellery & Watches", source: "board+web" },

  { name: "Ajmal Perfumes", floor: "G", category: "Perfumes", source: "board+web", aliases: ["ajmal", "perfume", "fragrance"] },
  { name: "Make Your Own Perfume", floor: "G", category: "Perfumes", source: "board+web", aliases: ["myop", "perfume"] },

  { name: "GKB Opticals", floor: "G", category: "Opticals", source: "board+web", aliases: ["glasses", "eyewear"] },
  { name: "Titan Eye Plus", floor: "G", category: "Opticals", source: "board+web", aliases: ["titan eyes plus", "titan eye+", "eyeplus", "eyewear"] },
  { name: "Vision Express", floor: "G", category: "Opticals", source: "board+web", aliases: ["eyewear", "glasses"] },

  { name: "Miniso", floor: "G", category: "Home Decor & Lifestyle", source: "board+web", aliases: ["gifts", "hobbies", "plushies", "gifting"] },
  { name: "Nestasia", floor: "G", category: "Home Decor & Lifestyle", source: "board+web", aliases: ["home decor", "ceramics"] },

  { name: "American Tourister", floor: "G", category: "Travel & Luggage", source: "board+web", aliases: ["luggage", "bags"] },
  { name: "Bagline", floor: "G", category: "Travel & Luggage", source: "web", aliases: ["bags", "luggage", "tommy hilfiger bags"] },
  { name: "Eume", floor: "G", category: "Travel & Luggage", source: "board", aliases: ["bags", "backpacks"] },
  { name: "IT Luggage", floor: "G", category: "Travel & Luggage", source: "board+web", aliases: ["suitcase"] },
  { name: "Safari", floor: "G", category: "Travel & Luggage", source: "board+web", aliases: ["luggage"] },
  { name: "VIP", floor: "G", category: "Travel & Luggage", source: "board+web", aliases: ["vip bags", "luggage"] },
  { name: "Wildcraft", floor: "G", category: "Travel & Luggage", source: "board+web", aliases: ["backpacks", "outdoor"] },

  // ── UPPER GROUND FLOOR ──────────────────────────────────────────────
  // Dining (official /dine: 4)
  { name: "Bateel", floor: "UG", category: "Cafés & Restaurants", source: "board+web", aliases: ["dates", "cafe"] },
  { name: "Cinnabon", floor: "UG", category: "Cafés & Restaurants", source: "board+web", aliases: ["cinnamon rolls", "bakery"] },
  { name: "Pret A Manger", floor: "UG", category: "Cafés & Restaurants", source: "board+web", aliases: ["pret", "coffee", "sandwiches"] },
  { name: "Toscano", floor: "UG", category: "Cafés & Restaurants", source: "board+web", aliases: ["italian", "pizza", "pasta"] },

  // Retail (official /brands: 53 unique + board-only entries)
  { name: "Azorte", floor: "UG", category: "Department Stores", source: "board+web", aliases: ["reliance azorte"] },
  { name: "H&M", floor: "UG", category: "Department Stores", source: "board+web", aliases: ["hm", "h and m"] },
  { name: "Lifestyle", floor: "UG", category: "Department Stores", source: "board" },
  { name: "Marks & Spencer", floor: "UG", category: "Department Stores", source: "board+web", aliases: ["m&s", "ms"] },
  { name: "Shoppers Stop", floor: "UG", category: "Department Stores", source: "board+web" },
  { name: "The Collective", floor: "UG", category: "Department Stores", source: "board+web", aliases: ["hugo boss", "luxury", "ralph lauren"] },
  { name: "The White Crow", floor: "UG", category: "Department Stores", source: "board+web", aliases: ["white crow"] },
  { name: "Westside", floor: "UG", category: "Department Stores", source: "board+web" },
  { name: "Zara", floor: "UG", category: "Department Stores", source: "board+web" },

  { name: "Armani Exchange", floor: "UG", category: "Bridge to Luxury", source: "board+web", aliases: ["a|x", "ax", "armani"] },
  { name: "Diesel", floor: "UG", category: "Bridge to Luxury", source: "board+web" },
  { name: "Lacoste", floor: "UG", category: "Bridge to Luxury", source: "board+web" },
  { name: "La Martina", floor: "UG", category: "Bridge to Luxury", source: "board+web" },
  { name: "Levi's", floor: "UG", category: "Bridge to Luxury", source: "board", aliases: ["levis", "jeans"] },
  { name: "Superdry", floor: "UG", category: "Bridge to Luxury", source: "board+web" },
  { name: "Tommy & CK (Club A)", floor: "UG", category: "Bridge to Luxury", source: "board", aliases: ["tommy hilfiger", "calvin klein", "ck", "tommy", "club a"] },

  { name: "Charles Tyrwhitt", floor: "UG", category: "Men's Fashion", source: "board+web", aliases: ["shirts"] },
  { name: "Jack & Jones", floor: "UG", category: "Men's Fashion", source: "board+web", aliases: ["jack and jones"] },

  { name: "Bugatti", floor: "UG", category: "Foot Fashion", source: "board+web", aliases: ["shoes"] },
  { name: "Birkenstock", floor: "UG", category: "Foot Fashion", source: "board+web", aliases: ["sandals", "shoes"] },

  { name: "Bose", floor: "UG", category: "Electronics", source: "board+web", aliases: ["audio", "headphones", "speakers"] },
  { name: "Dyson", floor: "UG", category: "Electronics", source: "board+web", aliases: ["vacuum", "airwrap", "hair"] },
  { name: "Samsung", floor: "UG", category: "Electronics", source: "board+web", aliases: ["phones", "galaxy"] },
  { name: "Uni Apple", floor: "UG", category: "Electronics", source: "board+web", aliases: ["uni", "apple", "iphone", "macbook", "ipad", "unicorn"] },

  { name: "LensCrafters", floor: "UG", category: "Opticals", source: "board+web", aliases: ["lenscrafter", "eyewear", "glasses"] },
  { name: "Runway", floor: "UG", category: "Opticals", source: "board+web", aliases: ["sunglasses"] },
  { name: "Sunglass Hut", floor: "UG", category: "Opticals", source: "board+web", aliases: ["sunglasses hut", "rayban", "sunglasses"] },

  { name: "Samsonite Black Label", floor: "UG", category: "Travel & Luggage", source: "board+web", aliases: ["black label", "samsonite", "luggage"] },

  { name: "Bath & Body Works", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["bbw", "candles", "body mist"] },
  { name: "Bobbi Brown", floor: "UG", category: "Cosmetics & Beauty", source: "board+web" },
  { name: "Forest Essentials", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["ayurveda", "skincare"] },
  { name: "Inglot", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["makeup"] },
  { name: "Juicy Couture", floor: "UG", category: "Cosmetics & Beauty", source: "board" },
  { name: "Kama Ayurveda", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["skincare"] },
  { name: "L'Occitane en Provence", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["l'occitane", "loccitane"] },
  { name: "MAC", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["mac cosmetics", "makeup"] },
  { name: "Nykaa Luxe", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["nykaa"] },
  { name: "Sephora", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["makeup", "beauty"] },
  { name: "The Body Shop", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["body shop"] },
  { name: "Tira", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["tira beauty", "reliance tira"] },
  { name: "Victoria's Secret", floor: "UG", category: "Cosmetics & Beauty", source: "board+web", aliases: ["vs", "victoria secret", "lingerie", "perfume"] },

  { name: "Breitling", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["watches"] },
  { name: "Daniel Wellington", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["dw", "watches"] },
  { name: "Ethos Summit", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["ethos", "ethos watches", "luxury watches"] },
  { name: "Fossil", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["watches"] },
  { name: "The House of Cavalli", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["house of cavalli", "cavalli", "just cavalli", "roberto cavalli"] },
  { name: "Rado & Longines", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["longines rado", "rado", "longines", "watches"] },
  { name: "Seiko", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["watches"] },
  { name: "Swarovski", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["crystal"] },
  { name: "Rado", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["watches"] },
  { name: "Tissot", floor: "UG", category: "Jewellery & Watches", source: "board+web", aliases: ["watches"] },

  { name: "Guess", floor: "UG", category: "Accessories", source: "board+web", aliases: ["bags", "watches"] },
  { name: "William Penn", floor: "UG", category: "Accessories", source: "board+web", aliases: ["pens", "gifts", "montblanc"] },

  { name: "Jean-Claude Biguine", floor: "UG", category: "Salon & Spa", source: "board+web", aliases: ["biguine salon", "jcb", "salon", "hair"] },

  { name: "Beaute Luxe", floor: "UG", category: "Perfumery", source: "board+web", aliases: ["perfume"] },
  { name: "Oud Arabia", floor: "UG", category: "Perfumery", source: "board+web", aliases: ["oud", "attar", "perfume"] },
  { name: "Parcos Luxe", floor: "UG", category: "Perfumery", source: "board+web", aliases: ["parcos", "perfume"] },

  // ── FIRST FLOOR ─────────────────────────────────────────────────────
  // Dining (official /dine: 4)
  { name: "Chaayos", floor: "1", category: "Cafés & Quick Bites", source: "board+web", aliases: ["chai", "tea"] },
  { name: "Chatime", floor: "1", category: "Cafés & Quick Bites", source: "board+web", aliases: ["boba", "bubble tea"] },
  { name: "Mad Over Donuts", floor: "1", category: "Cafés & Quick Bites", source: "board+web", aliases: ["mod", "donuts"] },
  { name: "Tim Hortons", floor: "1", category: "Cafés & Quick Bites", source: "board+web", aliases: ["coffee", "donuts"] },

  // Retail (official /brands: 59 unique + board-only entries)
  { name: "H&M", floor: "1", category: "Department Stores", source: "board+web", aliases: ["hm", "h and m"] },
  { name: "Lifestyle", floor: "1", category: "Department Stores", source: "board+web" },
  { name: "Marks & Spencer", floor: "1", category: "Department Stores", source: "board+web", aliases: ["m&s", "ms"] },
  { name: "Shoppers Stop", floor: "1", category: "Department Stores", source: "board+web" },
  { name: "Westside", floor: "1", category: "Department Stores", source: "board+web" },
  { name: "Zara", floor: "1", category: "Department Stores", source: "board+web" },

  { name: "American Eagle", floor: "1", category: "Bridge to Luxury", source: "board+web", aliases: ["ae", "american eagle outfitters"] },
  { name: "Beverly Hills Polo Club", floor: "1", category: "Bridge to Luxury", source: "web", aliases: ["bhpc", "polo"] },
  { name: "French Connection", floor: "1", category: "Bridge to Luxury", source: "web", aliases: ["fcuk"] },
  { name: "GAP", floor: "1", category: "Bridge to Luxury", source: "board+web" },
  { name: "GAS", floor: "1", category: "Bridge to Luxury", source: "board+web", aliases: ["gas jeans"] },
  { name: "Geox", floor: "1", category: "Foot Fashion", source: "web", aliases: ["shoes"] },
  { name: "Levi's", floor: "1", category: "Bridge to Luxury", source: "board+web", aliases: ["levis", "jeans"] },
  { name: "Mango Men & Women", floor: "1", category: "Bridge to Luxury", source: "board+web", aliases: ["mango", "mango men", "mango women"] },

  { name: "Allen Solly", floor: "1", category: "Men's Fashion", source: "board+web" },
  { name: "Celio", floor: "1", category: "Men's Fashion", source: "board+web" },
  { name: "Louis Philippe", floor: "1", category: "Men's Fashion", source: "board+web", aliases: ["lp"] },
  { name: "Nautica", floor: "1", category: "Men's Fashion", source: "board+web" },
  { name: "Rare Rabbit", floor: "1", category: "Men's Fashion", source: "board+web" },
  { name: "Raymond Made to Measure", floor: "1", category: "Men's Fashion", source: "board+web", aliases: ["raymond", "mtm"] },
  { name: "Raymond Ready to Wear", floor: "1", category: "Men's Fashion", source: "board+web", aliases: ["raymond", "rtw"] },
  { name: "Selected", floor: "1", category: "Men's Fashion", source: "board+web", aliases: ["selected homme"] },
  { name: "Simon Carter", floor: "1", category: "Men's Fashion", source: "board+web" },
  { name: "U.S. Polo Assn.", floor: "1", category: "Men's Fashion", source: "board+web", aliases: ["uspa", "us polo", "us polo assn"] },
  { name: "Van Heusen", floor: "1", category: "Men's Fashion", source: "board+web" },

  { name: "Ilem Japan", floor: "1", category: "Beauty & Wellness", source: "board+web", aliases: ["skincare", "japanese"] },

  { name: "Cover Story", floor: "1", category: "Women's Fashion", source: "board+web", aliases: ["coverstory"] },
  { name: "Enamor", floor: "1", category: "Women's Fashion", source: "board+web", aliases: ["lingerie"] },
  { name: "FableStreet", floor: "1", category: "Women's Fashion", source: "board+web", aliases: ["fable street"] },
  { name: "Forever New", floor: "1", category: "Women's Fashion", source: "board+web" },
  { name: "House of Fett", floor: "1", category: "Women's Fashion", source: "web", aliases: ["house fett", "fett"] },
  { name: "Hunkemöller", floor: "1", category: "Women's Fashion", source: "board+web", aliases: ["hunkemoller", "lingerie"] },
  { name: "La Vie En Rose", floor: "1", category: "Women's Fashion", source: "board+web", aliases: ["lingerie"] },
  { name: "Only", floor: "1", category: "Women's Fashion", source: "board+web" },
  { name: "Rareism", floor: "1", category: "Women's Fashion", source: "board+web", aliases: ["rare rabbit women"] },
  { name: "The Label Life", floor: "1", category: "Women's Fashion", source: "web", aliases: ["label life"] },
  { name: "Vero Moda", floor: "1", category: "Women's Fashion", source: "board+web" },
  { name: "Women's Secret", floor: "1", category: "Women's Fashion", source: "board+web", aliases: ["women secret", "lingerie"] },
  { name: "Wacoal", floor: "1", category: "Women's Fashion", source: "board", aliases: ["lingerie"] },

  { name: "Accessorize", floor: "1", category: "Bags & Accessories", source: "board+web" },
  { name: "Aldo Accessories", floor: "1", category: "Bags & Accessories", source: "board+web", aliases: ["aldo"] },
  { name: "Da Milano", floor: "1", category: "Bags & Accessories", source: "board+web", aliases: ["leather", "bags"] },
  { name: "Et Setara", floor: "1", category: "Bags & Accessories", source: "board+web", aliases: ["etsetara"] },
  { name: "Hidesign", floor: "1", category: "Bags & Accessories", source: "board+web", aliases: ["leather", "bags"] },
  { name: "Mokobara", floor: "1", category: "Bags & Accessories", source: "board+web", aliases: ["luggage", "backpacks"] },

  { name: "Colorbar", floor: "1", category: "Cosmetics", source: "board+web", aliases: ["makeup"] },
  { name: "Daily Life Forever52", floor: "1", category: "Cosmetics", source: "board+web", aliases: ["daily life forever 52", "forever52", "forever 52"] },
  { name: "Faces Canada", floor: "1", category: "Cosmetics", source: "board+web" },
  { name: "LoveChild by Masaba", floor: "1", category: "Cosmetics", source: "board+web", aliases: ["lovechild masaba", "masaba", "lovechild"] },
  { name: "Mars Cosmetics", floor: "1", category: "Cosmetics", source: "board+web", aliases: ["mars"] },
  { name: "Nykaa", floor: "1", category: "Cosmetics", source: "board", aliases: ["nykaa on trend"] },
  { name: "Renee Cosmetics", floor: "1", category: "Cosmetics", source: "board+web", aliases: ["renee"] },
  { name: "Sugar", floor: "1", category: "Cosmetics", source: "board+web", aliases: ["sugar cosmetics"] },

  { name: "Croma", floor: "1", category: "Audio & Electronics", source: "board+web", aliases: ["electronics", "tv", "laptops", "appliances", "tata croma"] },

  { name: "Adidas Originals", floor: "1", category: "Foot Fashion", source: "board+web", aliases: ["adidas original", "adidas", "sneakers"] },
  { name: "Aldo", floor: "1", category: "Foot Fashion", source: "board+web", aliases: ["shoes"] },
  { name: "Charles & Keith", floor: "1", category: "Foot Fashion", source: "board+web", aliases: ["c&k", "charles and keith"] },
  { name: "Rosso Brunello", floor: "1", category: "Foot Fashion", source: "board+web" },
  { name: "Steve Madden", floor: "1", category: "Foot Fashion", source: "board+web" },
  { name: "U.S. Polo Assn. Footwear", floor: "1", category: "Foot Fashion", source: "board", aliases: ["uspa", "us polo shoes"] },

  { name: "Palmonas", floor: "1", category: "Jewellery & Watches", source: "board+web", aliases: ["demi fine", "jewellery"] },
  { name: "CaratLane & Shaya", floor: "1", category: "Jewellery & Watches", source: "board+web", aliases: ["shaya by caratlane", "shaya", "caratlane"] },

  // ── SECOND FLOOR ────────────────────────────────────────────────────
  // Dining (official /dine: 5)
  { name: "AUR Coffee", floor: "2", category: "Cafés & Restaurants", source: "board+web", aliases: ["aur", "coffee"] },
  { name: "Blue Tokai", floor: "2", category: "Cafés & Restaurants", source: "board+web", aliases: ["coffee", "blue tokai coffee roasters"] },
  { name: "Burger King", floor: "2", category: "Cafés & Restaurants", source: "board+web", aliases: ["bk", "burgers"] },
  { name: "Copper Chimney", floor: "2", category: "Cafés & Restaurants", source: "board+web", aliases: ["north indian"] },
  { name: "Si Nonna's", floor: "2", category: "Cafés & Restaurants", source: "board+web", aliases: ["si nonnas", "sourdough pizza", "pizza"] },
  { name: "Go Fresh", floor: "2", category: "Health & Fresh", source: "board+web", aliases: ["so fresh", "salads", "juices", "healthy"] },

  // Retail (official /brands: 60 unique + board-only entries)
  { name: "Max", floor: "2", category: "Department Stores", source: "board+web", aliases: ["max fashion"] },
  { name: "Reliance Trends", floor: "2", category: "Department Stores", source: "board+web", aliases: ["trends"] },

  { name: "Ethnix by Raymond", floor: "2", category: "Men's Ethnic", source: "board+web", aliases: ["ethnix", "raymond ethnic", "kurta"] },
  { name: "Mohanlal Sons", floor: "2", category: "Men's Ethnic", source: "board+web", aliases: ["ethnic", "sherwani"] },
  { name: "Manyavar", floor: "2", category: "Men's Ethnic", source: "board+web", aliases: ["kurta", "wedding"] },
  { name: "Tasva", floor: "2", category: "Men's Ethnic", source: "board+web", aliases: ["ethnic", "wedding"] },

  { name: "Bonkers Corner", floor: "2", category: "Denim & Casualwear", source: "board+web", aliases: ["streetwear", "oversized"] },
  { name: "Cotton World", floor: "2", category: "Denim & Casualwear", source: "board+web", aliases: ["cottonworld"] },
  { name: "Sweet Dreams", floor: "2", category: "Denim & Casualwear", source: "board+web", aliases: ["sleepwear", "nightwear"] },
  { name: "Jaypore", floor: "2", category: "Denim & Casualwear", source: "board+web", aliases: ["ethnic", "craft"] },

  { name: "Allen Solly Women", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["allen solly woman"] },
  { name: "Amukti", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["ethnic"] },
  { name: "Ancestry", floor: "2", category: "Women's Fashion", source: "web", aliases: ["ethnic", "fusion wear"] },
  { name: "Aurelia", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["kurtis"] },
  { name: "Avantra by Trends", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["avantra", "sarees"] },
  { name: "Biba", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["ethnic"] },
  { name: "Cult91", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["cult 91"] },
  { name: "Ethnicity", floor: "2", category: "Women's Fashion", source: "board+web" },
  { name: "Fabindia", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["fab india"] },
  { name: "Go Colors", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["leggings"] },
  { name: "Kraus Jeans", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["kraus"] },
  { name: "Libas", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["ethnic"] },
  { name: "Meena Bazaar", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["sarees"] },
  { name: "Mohey", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["manyavar mohey", "bridal", "lehenga"] },
  { name: "Nawabi – The Royal Dhaage", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["nawabi", "royal dhaage"] },
  { name: "Soch", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["sarees", "ethnic"] },
  { name: "Van Heusen Women", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["van heusen woman"] },
  { name: "W", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["w for woman", "ethnic"] },
  { name: "Wishful", floor: "2", category: "Women's Fashion", source: "board+web", aliases: ["wishful by w"] },

  { name: "Baggit", floor: "2", category: "Bags & Accessories", source: "board+web", aliases: ["handbags"] },
  { name: "Lavie", floor: "2", category: "Bags & Accessories", source: "board+web", aliases: ["handbags"] },

  { name: "Mamaearth", floor: "2", category: "Beauty & Wellness", source: "board+web", aliases: ["mama earth", "skincare"] },
  { name: "Pure Elements", floor: "2", category: "Beauty & Wellness", source: "board+web" },

  { name: "Asus", floor: "2", category: "Audio & Electronics", source: "board+web", aliases: ["laptops", "rog"] },
  { name: "HP World", floor: "2", category: "Audio & Electronics", source: "board+web", aliases: ["hp", "laptops", "printers"] },
  { name: "Phonest", floor: "2", category: "Audio & Electronics", source: "board+web", aliases: ["phones", "mobile accessories"] },
  { name: "Reliance Digital", floor: "2", category: "Audio & Electronics", source: "board+web", aliases: ["electronics", "tv", "laptops", "appliances"] },

  { name: "Estele", floor: "2", category: "Jewellery", source: "board+web" },
  { name: "Kushal's Fashion Jewellery", floor: "2", category: "Jewellery", source: "board+web", aliases: ["kushals", "kushal's", "fashion jewellery"] },
  { name: "Peora", floor: "2", category: "Jewellery", source: "board+web" },

  { name: "Crossword", floor: "2", category: "Books & Stationery", source: "board+web", aliases: ["books", "toys", "stationery"] },

  { name: "Chumbak", floor: "2", category: "Home Decor & Accessories", source: "board+web", aliases: ["gifts", "decor"] },
  { name: "Home 360", floor: "2", category: "Home Decor & Accessories", source: "board+web" },
  { name: "Home Centre", floor: "2", category: "Home Decor & Accessories", source: "board+web", aliases: ["homecentre", "furniture", "home decor"] },
  { name: "India Circus", floor: "2", category: "Home Decor & Accessories", source: "board+web" },
  { name: "Konfo", floor: "2", category: "Home Decor & Accessories", source: "board+web" },
  { name: "Market 99", floor: "2", category: "Home Decor & Accessories", source: "board+web", aliases: ["market99", "home"] },
  { name: "MR.DIY", floor: "2", category: "Home Decor & Accessories", source: "board+web", aliases: ["mr diy", "hardware", "home", "tools"] },
  { name: "Portico", floor: "2", category: "Home Decor & Accessories", source: "board+web", aliases: ["bedsheets", "bedding"] },
  { name: "Uni Seoul", floor: "2", category: "Home Decor & Accessories", source: "board", aliases: ["uniseoul", "korean", "gifts"] },

  { name: "Third Eye Opticals", floor: "2", category: "Opticals", source: "board+web", aliases: ["3rd eye opticals", "glasses", "eyewear"] },

  { name: "Allen Solly Kids", floor: "2", category: "Kids Fashion & Toys", source: "board+web", aliases: ["allen solly junior", "kids"] },
  { name: "Ed-a-Mamma", floor: "2", category: "Kids Fashion & Toys", source: "board+web", aliases: ["ed a mamma", "kids"] },
  { name: "Jack & Jones Junior", floor: "2", category: "Kids Fashion & Toys", source: "board+web", aliases: ["jack and jones junior", "kids"] },
  { name: "Mothercare", floor: "2", category: "Kids Fashion & Toys", source: "board+web", aliases: ["baby", "kids"] },
  { name: "Tales & Stories", floor: "2", category: "Kids Fashion & Toys", source: "board+web", aliases: ["kids"] },
  { name: "U.S.P.A. Kids", floor: "2", category: "Kids Fashion & Toys", source: "board+web", aliases: ["uspa kids", "us polo kids"] },

  { name: "Inc.5", floor: "2", category: "Foot Fashion", source: "board+web", aliases: ["inc 5", "shoes"] },
  { name: "Mochi", floor: "2", category: "Foot Fashion", source: "board+web", aliases: ["shoes"] },
  { name: "Regal Shoes", floor: "2", category: "Foot Fashion", source: "board", aliases: ["regal", "shoes"] },

  { name: "Envi Salon", floor: "2", category: "Spa & Salons", source: "board+web", aliases: ["envi", "salon", "hair"] },

  // ── THIRD FLOOR ─────────────────────────────────────────────────────
  // Food Court & Quick Bites (official /dine + board-only)
  { name: "Amul Ice Lounge", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["amul", "ice cream"] },
  { name: "Asia 7 Express", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["asia 7", "asian", "chinese"] },
  { name: "Baskin Robbins", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["baskins robbins", "br", "ice cream"] },
  { name: "Big Scoop", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["ice cream"] },
  { name: "Boba Kat", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["bubble tea", "boba"] },
  { name: "Box8", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["box 8"] },
  { name: "California Burrito", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["mexican", "burrito"] },
  { name: "Café Peter", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["cafe peter", "coffee"] },
  { name: "Café Arabia", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["cafe arabia", "shawarma"] },
  { name: "CookieMan", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["cookie man", "cookies"] },
  { name: "The Crazy Noodles", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["crazy noodles", "noodles"] },
  { name: "Chaat Bazaar", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["chaat"] },
  { name: "Chicking", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["fried chicken"] },
  { name: "China Express", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["chinese"] },
  { name: "Delhiwale", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["delhiwalk", "delhi walk", "north indian"] },
  { name: "Dessert Works", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["desserts"] },
  { name: "Domino's", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["dominos", "pizza"] },
  { name: "Franks Hot Dogs", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["franks", "hot dog"] },
  { name: "Good Flippin' Burgers", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["good flippin burger", "burgers"] },
  { name: "Haldiram's", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["haldirams", "sweets", "chaat"] },
  { name: "House of Candy", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["candy"] },
  { name: "HAS South Bombay", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["south indian", "has"] },
  { name: "KFC", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["fried chicken"] },
  { name: "Kailash Parbat", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["chaat", "north indian"] },
  { name: "Kannu Ki Chai", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["chai", "tea"] },
  { name: "Keventers", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["milkshakes", "shakes"] },
  { name: "Manbhavan Thali", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["thali", "rajasthani"] },
  { name: "McDonald's", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["mcdonalds", "mcd", "burgers"] },
  { name: "Mad Over Donuts", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["mod", "donuts"] },
  { name: "My Froyoland", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["frozen yogurt", "froyo"] },
  { name: "Pizza Hut", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["pizza"] },
  { name: "Popeyes", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["chicken", "burgers"] },
  { name: "Rolls Mania", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["rolls", "kathi roll"] },
  { name: "'Sa Dosa", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["sa dosa", "dosa", "south indian"] },
  { name: "Sbarro", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["pizza"] },
  { name: "Simply Maratha", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["maharashtrian"] },
  { name: "Street Food by Punjab Grill", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["street foods by pg", "street foods by punjab grill", "punjab grill", "chaat"] },
  { name: "Smoke - The Sizzler House", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["smoke", "the sizzler house", "sizzlers"] },
  { name: "Squeez Juice Bar", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["squeez juice bars", "squeez", "juice"] },
  { name: "Subway", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["sandwiches", "subs"] },
  { name: "UpSouth", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["south indian", "dosa"] },
  { name: "Wadeshwar", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board", aliases: ["south indian", "dosa"] },
  { name: "Wow! China", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["wow china", "chinese"] },
  { name: "Wow! Momo", floor: "3", category: "Food Court", zone: "Oasis Food Court", source: "board+web", aliases: ["wow momo", "momos"] },

  // Gourmet Village / Eclectic Village / Restaurants (official /dine)
  { name: "Allora Milano", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["caffe allora", "allora", "italian"] },
  { name: "Aromas Café & Bistro", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["aromas cafe", "aromas", "coffee"] },
  { name: "Asia Kitchen", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["asian", "mainland china"] },
  { name: "Eight", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["asian", "bar"] },
  { name: "Fountain Sizzlers", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board", aliases: ["sizzlers"] },
  { name: "Ishaara", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["indian dining"] },
  { name: "Pop Tate's", floor: "3", category: "Cafés & Restaurants", zone: "Eclectic Village", source: "board+web", aliases: ["pop tates", "bar"] },
  { name: "Pizza Express", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["pizza"] },
  { name: "Punjab Grill", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["north indian"] },
  { name: "The Irish House", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["irish house", "pub", "bar"] },
  { name: "Uncle Peter's Pancakes", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["uncle peter pancake", "pancakes", "uncle peters"] },
  { name: "You Mee", floor: "3", category: "Cafés & Restaurants", zone: "Gourmet Village", source: "board+web", aliases: ["youmee", "ramen", "sushi", "asian"] },

  // Entertainment & Toys (official /brands: 4)
  { name: "Funcity", floor: "3", category: "Entertainment & Toys", source: "board+web", aliases: ["fun city", "arcade", "kids"] },
  { name: "Hamleys", floor: "3", category: "Entertainment & Toys", source: "board+web", aliases: ["toys"] },
  { name: "INOX", floor: "3", category: "Entertainment & Toys", source: "board+web", aliases: ["imax", "movies", "cinema", "multiplex"] },
  { name: "Timezone", floor: "3", category: "Entertainment & Toys", source: "board+web", aliases: ["arcade", "bowling", "games"] },

  // ── FOURTH FLOOR ────────────────────────────────────────────────────
  // Verified directly on official /brands (2) and /dine (1)
  { name: "Barbeque Nation", floor: "4", category: "Cafés & Restaurants", zone: "4th Floor Dining", source: "board+web", aliases: ["bbq nation", "buffet"] },
  { name: "P-52 Ice Skating Arena", floor: "4", category: "Entertainment & Toys", source: "board+web", aliases: ["p52", "ice skating", "skating"] },
  { name: "Virtual World", floor: "4", category: "Entertainment & Toys", source: "board+web", aliases: ["vr", "games"] }
];
