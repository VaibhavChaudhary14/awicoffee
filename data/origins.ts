export interface CoffeeOrigin {
  id: string;
  name: string;
  island: string;
  province: string;
  coordinates: { x: number; y: number }; // Percentage positions on custom Indonesian map SVG
  altitude: string;
  varieties: string[];
  processing: string;
  tastingNotes: string[];
  harvestSeason: string;
  description: string;
  soil: string;
  relatedProductIds: string[];
}

export const COFFEE_ORIGINS: CoffeeOrigin[] = [
  {
    id: "gayo",
    name: "Aceh Gayo",
    island: "Sumatra",
    province: "Aceh (Takengon & Bener Meriah)",
    coordinates: { x: 8, y: 18 },
    altitude: "1,200 – 1,700m ASL",
    varieties: ["Tim Tim", "Bourbon", "Ateng Super", "Catimor"],
    processing: "Giling Basah (Wet Hulled) & Full Washed",
    tastingNotes: ["Black Tea", "Lemongrass", "Wild Honey", "Sweet Citrus", "Brown Sugar"],
    harvestSeason: "October – April",
    description:
      "Perched around Lake Laut Tawar in the volcanic highlands of Central Aceh, Gayo is Indonesia’s largest Arabica growing territory. Shaded under pine and avocado trees, the cherries mature slowly, imparting crisp citrus acidity and clean tea-like florality.",
    soil: "Andosol Volcanic Ash",
    relatedProductIds: ["ribang-gayo", "gayo-specialty"],
  },
  {
    id: "lintong",
    name: "Lintong Nihuta",
    island: "Sumatra",
    province: "North Sumatra (Lake Toba Plateau)",
    coordinates: { x: 13, y: 30 },
    altitude: "1,400 – 1,600m ASL",
    varieties: ["Lasuna", "Garunggang", "Jember (S-795)", "Typica"],
    processing: "Traditional Giling Basah",
    tastingNotes: ["Dark Cocoa", "Fresh Cedar", "Dried Apricot", "Sweet Cane Syrup"],
    harvestSeason: "September – March",
    description:
      "Southwest of Lake Toba, the high volcanic plateaus of Humbang Hasundutan receive cool mist and abundant rainfall. Lintong coffee is prized worldwide for its deep cedar aroma, complex herbal sweetness, and pristine body.",
    soil: "Rich Volcanic Loam",
    relatedProductIds: ["lintong", "king-jantan"],
  },
  {
    id: "sidikalang",
    name: "Sidikalang",
    island: "Sumatra",
    province: "North Sumatra (Dairi Regency)",
    coordinates: { x: 11, y: 26 },
    altitude: "1,200 – 1,500m ASL",
    varieties: ["Typica", "Sigarar Utang", "S-795"],
    processing: "Semi-Washed & Giling Basah",
    tastingNotes: ["Bakers Dark Chocolate", "Clove Spice", "Brown Sugar", "Heavy Body"],
    harvestSeason: "October – March",
    description:
      "Sidikalang has been celebrated for over a century as North Sumatra's heritage coffee capital. The mineral-dense volcanic terrain produces exceptionally heavy-bodied beans with low acidity and warm, spicy chocolate undertones.",
    soil: "Basalt Volcanic Soils",
    relatedProductIds: ["sidikalang"],
  },
  {
    id: "mandheling",
    name: "Mandheling",
    island: "Sumatra",
    province: "North Sumatra (Mandailing Natal)",
    coordinates: { x: 15, y: 38 },
    altitude: "1,100 – 1,500m ASL",
    varieties: ["Ateng", "Typica", "Catimor"],
    processing: "Triple-Picked Wet Hulled (Giling Basah)",
    tastingNotes: ["Earthy Spice", "Dark Molasses", "Tobacco Leaf", "Velvety Crema"],
    harvestSeason: "November – May",
    description:
      "The historic benchmark of Indonesian coffee. Mandheling is renowned for its syrupy, lingering mouthfeel, near-zero tart acidity, and deep forest-floor spice notes that harmonize perfectly in traditional dark roasting.",
    soil: "Volcanic Alluvial Soils",
    relatedProductIds: ["mandheling-bintang", "bishop-blend"],
  },
  {
    id: "toraja",
    name: "Toraja Kalosi",
    island: "Sulawesi",
    province: "South Sulawesi (Tana Toraja)",
    coordinates: { x: 55, y: 48 },
    altitude: "1,400 – 1,800m ASL",
    varieties: ["S-795", "Toraja Typica", "Pacas"],
    processing: "Giling Basah & Washed",
    tastingNotes: ["Cardamom", "Warm Cinnamon", "Dark Cocoa", "Herbal Clean Finish"],
    harvestSeason: "May – October",
    description:
      "Grown along the misty, rugged central spine of Sulawesi by indigenous Torajan families. Toraja coffee features an unmistakable exotic spice profile, cardamom aromatics, and a remarkably velvety finish.",
    soil: "Mountain Iron-Rich Clay Loam",
    relatedProductIds: ["toraja-kalosi"],
  },
  {
    id: "flores",
    name: "Flores Bajawa",
    island: "Flores",
    province: "East Nusa Tenggara (Ngada Regency)",
    coordinates: { x: 62, y: 72 },
    altitude: "1,250 – 1,700m ASL",
    varieties: ["Yellow Caturra", "S-795", "Kartika"],
    processing: "Full Washed & Wet Hulled",
    tastingNotes: ["Milk Chocolate", "Sweet Floral", "Caramelized Apple", "Smooth Body"],
    harvestSeason: "June – September",
    description:
      "Planted on the volcanic plateaus beneath the active Mount Inerie volcano. The intense sunlight and mineral-rich volcanic ash bestow a natural milk-chocolate sweetness and delicate citrus fruitiness.",
    soil: "Active Volcanic Ash Terroir",
    relatedProductIds: ["flores-bajawa"],
  },
  {
    id: "papua",
    name: "Papua Wamena",
    island: "Papua",
    province: "Highland Papua (Baliem Valley)",
    coordinates: { x: 88, y: 55 },
    altitude: "1,600 – 2,000m ASL",
    varieties: ["Blue Mountain Typica", "Bourbon"],
    processing: "Full Washed Sundried",
    tastingNotes: ["Wild Berries", "Brown Sugar", "Orange Peel", "Silky Acidity"],
    harvestSeason: "May – October",
    description:
      "Nestled inside the remote, cloud-shrouded Baliem Valley of Jayawijaya. Grown completely organically without agrochemicals by indigenous Dani tribespeople. Produces an extraordinarily clean, sweet, and berry-toned cup.",
    soil: "Virgin Rainforest Highland Loam",
    relatedProductIds: ["king-jantan"],
  },
];
