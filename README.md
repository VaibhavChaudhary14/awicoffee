# AWI Coffee — Digital Experience & Heritage Roastery

> A modern, editorial digital experience for **AWI Coffee**, North Sumatra’s premier coffee roaster and exporter established in 1945.

---

## ☕ About AWI Coffee

Founded in 1945 in Binjai, North Sumatra under **SOEN LIE HIN**, AWI Coffee has spent eight decades perfecting the craft of Indonesian coffee. From smallholder volcanic terroirs to German PROBAT industrial drum roasting, certified MUI Halal assurance, and dual pneumatic destoning, AWI Coffee delivers authentic Indonesian coffee to consumers, cafés, and distributors worldwide.

---

## 🎨 Brand Identity System

This web experience is built on AWI Coffee's official brand identity:

- **Forest Green (`#0D4D31`)**: Primary identity color for packaging, header accents, and buttons.
- **Warm Cream (`#F5EBD7`)**: Tactile paper base for backgrounds and editorial layout.
- **Saffron (`#D1944A`)**: Warm highlight for badges, accents, and ratings.
- **Sage Green (`#9DB58A`)**: Organic accent representing Indonesian terroir.
- **Typography**: 
  - **Fraunces / Recoleta** (Headings & Display)
  - **DM Sans / Inter** (Body & Interface)

---

## 🚀 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, React 18)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations & Motion**: [Framer Motion](https://www.framer-motion.com/) & [Canvas Confetti](https://github.com/catdad/canvas-confetti)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

---

## 📦 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/VaibhavChaudhary14/awicoffee.git

# Navigate to project directory
cd awicoffee

# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📂 Project Structure

```
├── app/                  # Next.js App Router (layout, page, global css)
├── components/           # UI components
│   ├── ui/               # Aceternity & animated components (3D card, Bento, moving borders)
│   ├── AwiLogo.tsx       # Authentic brand logo component
│   ├── CoffeeContainer   # 3D SVG takeaway cup container
│   ├── Hero.tsx          # Full-screen editorial hero section
│   ├── ProductDock.tsx   # Floating interactive product selector tray
│   ├── ProductCatalog.tsx# Roastery coffee offerings catalogue
│   ├── OriginsAtlas.tsx  # Interactive Indonesian coffee origins map
│   ├── ForBusiness.tsx   # Wholesale, café, and export inquiry portal
│   ├── WhereToBuy.tsx    # Regional fulfillment hubs & café outlets
│   └── Footer.tsx        # Archival dispatch footer
├── data/                 # Product catalog, origins data, links
├── public/               # Static assets & brand graphics
└── tailwind.config.js    # Custom brand color tokens & font families
```

---

## 📄 License

© 1945–2026 PT AWI KOPI INDONESIA / PT Dua Harimau Sumatera. All rights reserved.
