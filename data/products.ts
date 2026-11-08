export type ProductCategory =
  | "Single Origin Coffee"
  | "Signature Blends"
  | "Café Blends"
  | "Traditional Coffee"
  | "Robusta Coffee"
  | "Tea";

export type BrewingMethod =
  | "Espresso"
  | "Pour Over / V60"
  | "French Press"
  | "Tubruk (Traditional)"
  | "Cold Brew"
  | "Moka Pot"
  | "Filter";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: ProductCategory;
  origin: string;
  price: number;
  formattedPrice: string;
  unit: string;
  roastLevel: string;
  process: string;
  elevation: string;
  notes: string[];
  brewingMethods: BrewingMethod[];
  description: string;
  accentColor: string;
  badge: string;
  image: string;
  beanType: "Arabica" | "Robusta" | "Blend";
  flavorCategory: "chocolatey_nutty" | "fruity_floral" | "sweet_caramel" | "bold_earthy";
}

export const PRODUCTS: Product[] = [
  // 1. King Jantan
  {
    id: "king-jantan",
    name: "King Jantan",
    subtitle: "Sumatra Peaberry Grade 1 (Kopi Lanang)",
    category: "Single Origin Coffee",
    origin: "Lintong Nihuta, North Sumatra",
    price: 154000,
    formattedPrice: "Rp 154.000",
    unit: "/ 227g Whole Bean",
    roastLevel: "Medium-Dark Omni",
    process: "Giling Basah Specialty",
    elevation: "1,550m ASL",
    notes: ["Dark Cocoa", "Ripe Plum", "Cedar Wood", "Dense Crema"],
    brewingMethods: ["Espresso", "Pour Over / V60", "Moka Pot", "French Press"],
    description:
      "Rare single-seed round peaberry beans representing only 3% of each highland Sumatra harvest. Roasted on German PROBAT drum machinery to bring out concentrated dark chocolate density and long lingering cedar.",
    accentColor: "#632713",
    badge: "RARE PEABERRY (TOP 3%)",
    image: "https://www.awicoffee.com/wp-content/uploads/2023/12/KJ-B-min-1-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "chocolatey_nutty",
  },

  // 2. Bishop Blend
  {
    id: "bishop-blend",
    name: "Bishop Blend",
    subtitle: "Heritage Espresso Roast (80:20)",
    category: "Signature Blends",
    origin: "North Sumatra & Java Highlands",
    price: 135000,
    formattedPrice: "Rp 135.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Dark Roast",
    process: "Washed & Natural Blend",
    elevation: "1,400m ASL",
    notes: ["Toasted Hazelnut", "Brown Sugar", "Dark Molasses", "Thick Crema"],
    brewingMethods: ["Espresso", "Moka Pot", "French Press", "Tubruk (Traditional)"],
    description:
      "AWI Coffee's benchmark espresso formulation. Crafted with 80% highland Sumatra Arabica and 20% fine Robusta for a thick golden crema, syrupy mouthfeel, and rich dark chocolate sweetness in milk lattes.",
    accentColor: "#632713",
    badge: "SIGNATURE ESPRESSO",
    image: "https://www.awicoffee.com/wp-content/uploads/2026/06/S-S-B-1KG-1024x1024.jpg",
    beanType: "Blend",
    flavorCategory: "chocolatey_nutty",
  },

  // 3. Tokyo Drift
  {
    id: "tokyo-drift",
    name: "Tokyo Drift",
    subtitle: "SCAJ Tokyo International Roastery Roast",
    category: "Signature Blends",
    origin: "Sumatra Mandheling & Ethiopian Heirloom",
    price: 165000,
    formattedPrice: "Rp 165.000",
    unit: "/ 200g Whole Bean",
    roastLevel: "Medium-Light Roast",
    process: "Anaerobic Natural & Honey",
    elevation: "1,650m ASL",
    notes: ["Blueberry Jam", "Bergamot Citrus", "Vanilla Bean", "Jasmine Finish"],
    brewingMethods: ["Pour Over / V60", "Filter", "Espresso", "Cold Brew"],
    description:
      "Formulated for AWI's debut exhibition at the Specialty Coffee Association of Japan (SCAJ) in Tokyo. Features high-elevation Mandheling with vibrant berry notes and silky tea-like elegance.",
    accentColor: "#EC6426",
    badge: "SCAJ TOKYO EXHIBITION",
    image: "https://www.awicoffee.com/wp-content/uploads/2024/01/EG-B-1-1024x1024.jpg",
    beanType: "Blend",
    flavorCategory: "fruity_floral",
  },

  // 4. Red Cherry Gayo
  {
    id: "red-cherry-gayo",
    name: "Red Cherry Gayo",
    subtitle: "Highland 100% Ripe Cherry Micro-Lot",
    category: "Single Origin Coffee",
    origin: "Pantang Musara, Central Aceh (Sumatra)",
    price: 162000,
    formattedPrice: "Rp 162.000",
    unit: "/ 200g Whole Bean",
    roastLevel: "Light-Medium Roast",
    process: "Natural Red Cherry Sun-Dried",
    elevation: "1,600m ASL",
    notes: ["Ripe Strawberry", "Red Apple", "Wild Honeycomb", "Winey Finish"],
    brewingMethods: ["Pour Over / V60", "Filter", "Cold Brew", "French Press"],
    description:
      "Hand-harvested strictly at peak crimson ripeness (22+ Brix sugar density). Slow patio-dried for 28 days to produce explosive stone fruit sweetness, strawberry notes, and vibrant juicy body.",
    accentColor: "#F8A91F",
    badge: "100% RED CHERRY MICRO-LOT",
    image: "https://www.awicoffee.com/wp-content/uploads/2023/12/RC-B-min-1-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "fruity_floral",
  },

  // 2. Rook Blend
  {
    id: "rook-blend",
    name: "Rook Blend",
    subtitle: "Specialty Café House Blend",
    category: "Café Blends",
    origin: "Gayo & Mandheling Cooperative Lots",
    price: 140000,
    formattedPrice: "Rp 140.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Medium-Dark Roast",
    process: "Semi-Washed & Full Washed",
    elevation: "1,450m ASL",
    notes: ["Salted Caramel", "Warm Toffee", "Almond Paste", "Cocoa Finish"],
    brewingMethods: ["Espresso", "Moka Pot", "French Press", "Cold Brew"],
    description:
      "Engineered specifically for commercial cafés and espresso bars. Balances sweetness and velvety body that cuts through steamed whole milk or oat milk without overpowering astringency.",
    accentColor: "#EC6426",
    badge: "CAFÉ FAVORITE",
    image: "https://www.awicoffee.com/wp-content/uploads/2026/06/S-S-R-1KG-1024x1024.jpg",
    beanType: "Blend",
    flavorCategory: "sweet_caramel",
  },

  // 3. Ribang Gayo
  {
    id: "ribang-gayo",
    name: "Ribang Gayo",
    subtitle: "Aceh Gayo Highland Micro-Lot",
    category: "Single Origin Coffee",
    origin: "Takengon, Central Aceh (Sumatra)",
    price: 158000,
    formattedPrice: "Rp 158.000",
    unit: "/ 200g Whole Bean",
    roastLevel: "Medium Roast",
    process: "Wet Hulled (Giling Basah)",
    elevation: "1,550m ASL",
    notes: ["Sweet Citrus", "Black Tea", "Lemongrass", "Wild Honey"],
    brewingMethods: ["Pour Over / V60", "Filter", "French Press", "Cold Brew"],
    description:
      "Grown in the volcanic soils surrounding Lake Laut Tawar in Takengon, Aceh. Showcases classic Gayo herbal brightness with refined lemongrass florals and honeyed sweetness when brewed as filter.",
    accentColor: "#F8A91F",
    badge: "GAYO MICRO-LOT",
    image: "https://www.awicoffee.com/wp-content/uploads/2024/01/RB-B-1-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "fruity_floral",
  },

  // 4. Knight Blend
  {
    id: "knight-blend",
    name: "Knight Blend",
    subtitle: "Signature Highland Espresso formulation",
    category: "Signature Blends",
    origin: "Lintong & Java Highland Cooperatives",
    price: 138000,
    formattedPrice: "Rp 138.000",
    unit: "/ 1kg Bag",
    roastLevel: "Medium-Dark Roast",
    process: "Washed Specialty",
    elevation: "1,450m ASL",
    notes: ["Dark Cocoa", "Roasted Almond", "Nutmeg", "Syrupy Body"],
    brewingMethods: ["Espresso", "Moka Pot", "French Press"],
    description:
      "AWI Coffee's commercial espresso workhorse. Blended for robust body, thick crema retention, and rich nutty chocolate character that pairs perfectly with milk beverages.",
    accentColor: "#632713",
    badge: "1KG COMMERCIAL ROAST",
    image: "https://www.awicoffee.com/wp-content/uploads/2026/06/S-S-K-1KG-1024x1024.jpg",
    beanType: "Blend",
    flavorCategory: "chocolatey_nutty",
  },

  // 5. Mandheling Bintang
  {
    id: "mandheling-bintang",
    name: "Mandheling Bintang",
    subtitle: "Traditional Heritage Grade 1",
    category: "Single Origin Coffee",
    origin: "Mandailing Natal & Lake Toba Plateau",
    price: 145000,
    formattedPrice: "Rp 145.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Dark Roast",
    process: "Giling Basah (Triple Picked)",
    elevation: "1,350m ASL",
    notes: ["Dark Chocolate", "Earthy Spice", "Tobacco Leaf", "Velvety Body"],
    brewingMethods: ["Espresso", "Tubruk (Traditional)", "French Press", "Moka Pot"],
    description:
      "The soul of North Sumatran coffee history. Famous for its thick syrupy mouthfeel, low acidity, and deep earthy undertones. Destoned twice to protect burrs and ensure clean extraction.",
    accentColor: "#EC6426",
    badge: "HERITAGE GRADE 1",
    image: "https://www.awicoffee.com/wp-content/uploads/2023/12/MB-B-min-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "bold_earthy",
  },

  // 6. Sidikalang
  {
    id: "sidikalang",
    name: "Sidikalang Arabica",
    subtitle: "Dairi Highland Volcanic Lot",
    category: "Single Origin Coffee",
    origin: "Dairi Regency, North Sumatra",
    price: 142000,
    formattedPrice: "Rp 142.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Medium-Dark Roast",
    process: "Semi-Washed",
    elevation: "1,400m ASL",
    notes: ["Dark Bakers Chocolate", "Clove Spice", "Brown Sugar", "Full Body"],
    brewingMethods: ["Tubruk (Traditional)", "French Press", "Espresso", "Moka Pot"],
    description:
      "Cultivated on the mineral-rich volcanic plateau of Dairi Regency. Revered across Sumatra for decades for its robust character, low acidity, and rich finish that withstands condensed milk or black drinking.",
    accentColor: "#F8A91F",
    badge: "VOLCANIC TERROIR",
    image: "https://www.awicoffee.com/wp-content/uploads/2023/12/GW-B-min-1-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "chocolatey_nutty",
  },

  // 7. Lintong
  {
    id: "lintong",
    name: "Lintong Nihuta",
    subtitle: "Lake Toba Southwest Basin",
    category: "Single Origin Coffee",
    origin: "Humbang Hasundutan, North Sumatra",
    price: 148000,
    formattedPrice: "Rp 148.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Medium Roast",
    process: "Wet Hulled (Giling Basah)",
    elevation: "1,500m ASL",
    notes: ["Dried Apricot", "Dark Cocoa", "Fresh Cedar", "Cane Syrup"],
    brewingMethods: ["Pour Over / V60", "French Press", "Cold Brew", "Filter"],
    description:
      "Grown in the high plateaus southwest of Lake Toba under shade trees. Features sweet herbal cedar notes, mild tropical fruit sweetness, and a silky clean body unique to Lintong micro-climates.",
    accentColor: "#632713",
    badge: "TOBA PLATEAU",
    image: "https://www.awicoffee.com/wp-content/uploads/2026/06/S-S-K-1KG-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "fruity_floral",
  },

  // 8. Gayo
  {
    id: "gayo-specialty",
    name: "Gayo Organic Arabica",
    subtitle: "Highland Forest Lot",
    category: "Single Origin Coffee",
    origin: "Bener Meriah, Aceh (Sumatra)",
    price: 150000,
    formattedPrice: "Rp 150.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Medium Roast",
    process: "Full Washed",
    elevation: "1,600m ASL",
    notes: ["Orange Blossom", "Red Apple", "Brown Sugar", "Crisp Acidity"],
    brewingMethods: ["Pour Over / V60", "Filter", "French Press", "Cold Brew"],
    description:
      "Clean washed lot from highland smallholder families in Bener Meriah. Sweet, clean, floral cup with crisp citrus acidity and brown sugar caramel finish.",
    accentColor: "#EC6426",
    badge: "CLEAN WASHED",
    image: "https://www.awicoffee.com/wp-content/uploads/2023/12/GW-B-min-1-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "fruity_floral",
  },

  // 9. Toraja
  {
    id: "toraja-kalosi",
    name: "Toraja Kalosi",
    subtitle: "Sulawesi Highland Specialty",
    category: "Single Origin Coffee",
    origin: "Tana Toraja, South Sulawesi",
    price: 160000,
    formattedPrice: "Rp 160.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Medium-Dark Roast",
    process: "Semi-Washed",
    elevation: "1,700m ASL",
    notes: ["Cardamom", "Warm Cinnamon", "Dark Cocoa", "Velvety Finish"],
    brewingMethods: ["Pour Over / V60", "French Press", "Espresso", "Filter"],
    description:
      "Cultivated on the high mountains of South Sulawesi. World-renowned for its spicy, herbal aroma, subtle cardamom notes, and deep velvety finish with minimal astringency.",
    accentColor: "#F8A91F",
    badge: "SULAWESI HIGHLAND",
    image: "https://www.awicoffee.com/wp-content/uploads/2024/01/EK-B-1-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "bold_earthy",
  },

  // 10. Flores
  {
    id: "flores-bajawa",
    name: "Flores Bajawa",
    subtitle: "Inerie Volcano Volcanic Ash Terroir",
    category: "Single Origin Coffee",
    origin: "Ngada Regency, Flores Island (NTT)",
    price: 155000,
    formattedPrice: "Rp 155.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Medium Roast",
    process: "Wet Hulled & Sun Dried",
    elevation: "1,450m ASL",
    notes: ["Milk Chocolate", "Sweet Floral", "Caramelized Apple", "Smooth Body"],
    brewingMethods: ["Pour Over / V60", "Espresso", "French Press", "Cold Brew"],
    description:
      "Grown on the slopes of Mount Inerie in Flores. Volcanic soils impart sweet milk chocolate notes, pleasant floral fragrance, and gentle clean apple sweetness.",
    accentColor: "#632713",
    badge: "BAJAWA VOLCANO",
    image: "https://www.awicoffee.com/wp-content/uploads/2024/01/CD-B-1-1024x1024.jpg",
    beanType: "Arabica",
    flavorCategory: "sweet_caramel",
  },

  // 11. Traditional Coffee: Kopi Tubruk Heritage
  {
    id: "kopi-tubruk-1945",
    name: "Kopi Tubruk 1945",
    subtitle: "Original Warkop Heritage Grind",
    category: "Traditional Coffee",
    origin: "North Sumatra Heritage Lots",
    price: 55000,
    formattedPrice: "Rp 55.000",
    unit: "/ 250g Fine Ground",
    roastLevel: "Dark Roast",
    process: "Traditional Roasted & Micro-Ground",
    elevation: "1,100m ASL",
    notes: ["Dark Cocoa", "Caramelized Sugar", "Toasted Cereal", "Heavy Body"],
    brewingMethods: ["Tubruk (Traditional)", "Moka Pot"],
    description:
      "The authentic daily brew enjoyed across North Sumatran coffee stalls since 1945. Micro-ground for direct boiling water immersion (Tubruk) to yield thick natural foam and nostalgic smoky sweetness.",
    accentColor: "#632713",
    badge: "1945 WARUNG RECIPE",
    image: "https://www.awicoffee.com/wp-content/uploads/2026/06/S-S-B-1KG-1024x1024.jpg",
    beanType: "Blend",
    flavorCategory: "bold_earthy",
  },

  // 12. Robusta Coffee: Robusta Gold Dampit
  {
    id: "robusta-gold",
    name: "Robusta Gold Fine",
    subtitle: "High-Elevation Fine Robusta",
    category: "Robusta Coffee",
    origin: "East Java & South Sumatra",
    price: 68000,
    formattedPrice: "Rp 68.000",
    unit: "/ 250g Whole Bean",
    roastLevel: "Dark Roast",
    process: "Dry Processed Natural",
    elevation: "900m ASL",
    notes: ["Roasted Walnut", "Dark Cocoa Butter", "Malt", "Massive Crema"],
    brewingMethods: ["Espresso", "Tubruk (Traditional)", "Moka Pot"],
    description:
      "Selected large screen-18 beans free of defects. Delivers double the caffeine, zero sour acidity, and massive crema suited for iced milk coffee (es kopi susu aren).",
    accentColor: "#EC6426",
    badge: "FINE ROBUSTA GRADE 1",
    image: "https://www.awicoffee.com/wp-content/uploads/2026/06/S-S-R-1KG-1024x1024.jpg",
    beanType: "Robusta",
    flavorCategory: "chocolatey_nutty",
  },

  // 13. Tea: Artisan Jasmine Green Tea
  {
    id: "artisan-tea",
    name: "North Sumatra Jasmine Green",
    subtitle: "Highland Hand-Plucked Leaf",
    category: "Tea",
    origin: "Sidamanik Tea Estate, North Sumatra",
    price: 48000,
    formattedPrice: "Rp 48.000",
    unit: "/ 100g Loose Leaf",
    roastLevel: "Lightly Pan-Fired",
    process: "Sun Dried & Jasmine Scented",
    elevation: "1,200m ASL",
    notes: ["Fresh Jasmine Bloom", "Honey Melon", "Steamed Green", "Gentle Floral"],
    brewingMethods: ["Filter", "Pour Over / V60"],
    description:
      "Hand-plucked tender green tea buds scented with fresh jasmine blossom from the historic Sidamanik highlands near Lake Toba.",
    accentColor: "#F8A91F",
    badge: "HIGHLAND TEA ESTATE",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuABgXymn9JO-Bkb2xZ_LG2PJai4sqtDK5MDSXGUtygA7TkqGg8ghpH678fHGuZQjLklogcGhQeZ9fNYgau-Z35V5yiyWzTi_Dr6fm7JUy5oQ6fHHXwccAQadrRIV_kH_p133B8m2a9QOjzlkh2s0Nw9_etGO68jzKzkCSU9VzlR-5Ajzkk2XvxP39EyOAwkhtIjja85C7PSTbhI-vQevVvmi5fipV0hG5NwTIJuzfxA",
    beanType: "Blend",
    flavorCategory: "fruity_floral",
  },
];
