export interface JournalArticle {
  id: string;
  title: string;
  slug: string;
  category:
    | "Coffee Origins"
    | "Brewing Guides"
    | "Coffee Knowledge"
    | "Company Stories"
    | "Recipes"
    | "News and Events";
  excerpt: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
  keyPoints: string[];
  content: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: "giling-basah-heritage",
    title: "Understanding Giling Basah: Indonesia's Unique Wet-Hulling Method",
    slug: "understanding-giling-basah",
    category: "Coffee Knowledge",
    excerpt:
      "Why Sumatra's iconic wet-hulling technique produces the syrupy body, deep cedar aroma, and low acidity beloved across the world.",
    readTime: "5 min read",
    date: "October 14, 2026",
    author: "AWI Master Roaster Team",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmRuEkOautFy4MLj99_ssL6NNlTKtOxdTzUDFzNM4u73oGteHPnGbfbbxUHHLNkAL8NDXtczmAXBZL-2IyILY9JCZgCpQrm5BMjDnqqEoqYy179tTUOfMI6kQ8KvGnXWHeqfnmkFTf3-88TYS8qXsTahZOX8_MYWWlRdrwP9JLrN6ochazGu6X42JAV1_-dAZBVNiqddNhOEModvOqN54hWe4QsaXF8m5LxJQmDjoq",
    keyPoints: [
      "Cherries depulped within hours and parchment hulled at 30-35% moisture content",
      "Creates the distinctive blue-green raw bean appearance ('green jade')",
      "Generates exceptional viscous body and earthy sweetness ideal for espresso",
    ],
    content:
      "In high humidity tropical climates like Sumatra and Sulawesi, coffee parchment takes weeks to dry. Generational Sumatran farmers developed Giling Basah (wet-hulling), removing parchment when beans are still semi-moist. This ancient practice is the metallurgical secret behind Mandheling’s heavy syrup body.",
  },
  {
    id: "perfect-v60-aceh-gayo",
    title: "Mastering V60 Pour-Over with High-Elevation Aceh Gayo",
    slug: "mastering-v60-aceh-gayo",
    category: "Brewing Guides",
    excerpt:
      "A barista's ratio and water temperature guide to extract lemongrass brightness, jasmine florals, and wild honey sweetness without bitterness.",
    readTime: "4 min read",
    date: "November 02, 2026",
    author: "Two Tigers Coffee Lab",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuABgXymn9JO-Bkb2xZ_LG2PJai4sqtDK5MDSXGUtygA7TkqGg8ghpH678fHGuZQjLklogcGhQeZ9fNYgau-Z35V5yiyWzTi_Dr6fm7JUy5oQ6fHHXwccAQadrRIV_kH_p133B8m2a9QOjzlkh2s0Nw9_etGO68jzKzkCSU9VzlR-5Ajzkk2XvxP39EyOAwkhtIjja85C7PSTbhI-vQevVvmi5fipV0hG5NwTIJuzfxA",
    keyPoints: [
      "Ratio: 1:15 brew ratio (18g coffee to 270g water at 92°C)",
      "Grind: Medium-fine (around 24 clicks on standard burr)",
      "Bloom: 45 seconds with 50g water to release trapped CO2",
    ],
    content:
      "High altitude Arabica from Bener Meriah and Takengon has high cellular density. By pouring in three controlled concentric pulses, you prevent over-extraction while unlocking the delicate bergamot and brown sugar profile.",
  },
  {
    id: "binjai-to-tokyo",
    title: "From Binjai 1945 to Tokyo SCAJ: 80 Years of Roasting Integrity",
    slug: "binjai-to-tokyo-scaj-history",
    category: "Company Stories",
    excerpt:
      "How grandfather Jio Oen Jaw’s humble coal drum roaster in Binjai evolved into third-generation international specialty showcases at Tokyo Big Sight.",
    readTime: "6 min read",
    date: "August 28, 2026",
    author: "AWI Family Heritage Archive",
    image: "https://lh3.googleusercontent.com/aida/AEtjO1USZfqzFb1yTtoYDbqtPJpDE7IcU8TyHCIuJZoGHJkFHLzLXhcPiJzXXmGlbQWbHCuKD9evQzh4PwkRh9i88nJUBJ2tjZ21skrAe73C39Ng8CyLlmxnqiehMU0uyn5XZaF-HWepZdVdGIz16Hmff_aRMfB_Ck0FTdgJVJ742mNeY9xGvQ6M18tMPFk7owkS6_PCrrwe_dr1dnDZc1ViVC0Vs6HNcdjdLZQrM4scb7egiw",
    keyPoints: [
      "1945: Jio Oen Jaw founded SOEN LIE HIN in Binjai, North Sumatra",
      "1970: Rebranded as UD Segar Harum with regional distribution",
      "2018 & 2019: Official Indonesian specialty coffee exhibitor at SCAJ Tokyo",
    ],
    content:
      "When grandfather Jio began roasting in 1945, there were no computer data loggers or digital infrared bean thermometers. Quality was measured by sound, smell, and the snap of the bean. That foundational respect for heat and bean physics remains the cornerstone of our PROBAT drum operations today.",
  },
  {
    id: "kopi-susu-aren-recipe",
    title: "Authentic Indonesian Es Kopi Susu Gula Aren: The Roaster's Recipe",
    slug: "es-kopi-susu-gula-aren-recipe",
    category: "Recipes",
    excerpt:
      "Crafting the perfect balance of organic palm nectar, fresh milk, and concentrated Bishop Blend double shot.",
    readTime: "3 min read",
    date: "September 19, 2026",
    author: "Warung Kopi AWI Barista Guild",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5auHJvfQecueluv-FG5WDZjkRpo0KN_fkq0f43FcLX1na30Eh1YoIzPjE3OYY0g_qZTpZmU14pzLUxhvchKzNC6wwAq1kSV1_tPDmSPW67P21NFu8WU_WWtvlcND4SVps0nMYOYU_HaM7PGwQywYAWlHkDwQXCmN_88714GDtEpE39n6Vd_Wn9k4uGn_fnWzqyPUjK-D2whgBYFJGJEkYVC7FlL_dDiyMnO6M0tn8",
    keyPoints: [
      "Espresso: 36g double shot Bishop Blend (80:20 Arabica/Robusta)",
      "Sweetener: 20ml liquid Arenga palm sugar (Gula Aren)",
      "Dairy: 100ml fresh pasteurized whole milk or oat milk",
    ],
    content:
      "The secret to a non-watery iced kopi susu aren lies in extraction pressure and bean density. The 20% high-elevation fine Robusta in Bishop Blend prevents the dairy fat from masking the deep roasted cacao notes.",
  },
  {
    id: "scaj-tokyo-recap",
    title: "SCAJ Tokyo Exhibition: Introducing Sumatran Peaberry to Japan",
    slug: "scaj-tokyo-peaberry-showcase",
    category: "News and Events",
    excerpt:
      "AWI Coffee’s export division PT Dua Harimau Sumatera presented King Jantan peaberry and anaerobic Gayo lots to Tokyo's discerning coffee masters.",
    readTime: "4 min read",
    date: "July 12, 2026",
    author: "International Trade Desk",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmRuEkOautFy4MLj99_ssL6NNlTKtOxdTzUDFzNM4u73oGteHPnGbfbbxUHHLNkAL8NDXtczmAXBZL-2IyILY9JCZgCpQrm5BMjDnqqEoqYy179tTUOfMI6kQ8KvGnXWHeqfnmkFTf3-88TYS8qXsTahZOX8_MYWWlRdrwP9JLrN6ochazGu6X42JAV1_-dAZBVNiqddNhOEModvOqN54hWe4QsaXF8m5LxJQmDjoq",
    keyPoints: [
      "Exhibited under PT Dua Harimau Sumatera (DHS) banner at Tokyo Big Sight",
      "Over 1,200 Japanese roasters cupped AWI’s rare King Jantan peaberry lot",
      "Reinforced export credentials with certified Halal and PROBAT precision",
    ],
    content:
      "Japanese specialty coffee buyers demand perfection in sorting and screen uniformity. AWI’s dual pneumatic destoning and triple-hand-sorting protocols received widespread praise from Q-graders across Tokyo and Osaka.",
  },
];
