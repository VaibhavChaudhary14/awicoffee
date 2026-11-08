# AWI COFFEE — Design System Specification
**Brand Identity & UI Design System: Heritage Specialty Roastery**  
*Brand Update: Forest Green & Warm Cream Identity System (November 2026)*  
*Core Positioning: "A Legacy Brewed Since 1945" • "Brewed for Curious Minds."*

---

## 1. Brand North Star & Creative Direction

The AWI COFFEE design system expresses a refined synthesis of **mid-century North Sumatran roasting heritage (Est. 1945)** and **contemporary specialty coffee cafe culture**. The aesthetic centers on tactile luxury, earthy warmth, and an engaging, curious personality.

- **Primary Brand Identity**: The **AWI Wordmark** (custom lowercase serif `awi` with 3 rising steam waves from the dot of the letter *i*, and `coffee` centered below). The wordmark anchors all primary packaging, digital headers, and architectural signage.
- **Secondary Brand Asset**: **The Beanie Mascot** (a relaxed, friendly character wearing a knit ribbed beanie, sipping coffee, and reading a book at a bistro table). Used as an illustrated companion across packaging bases, takeout cups, tote bags, stickers, and window vinyls.
- **Design Movement**: *Forest Green & Warm Cream Earthy Editorial*. Combines deep botanical greens with creamy unbleached paper stock, accented by warm saffron and soothing sage.
- **Brand Positioning**:
  - Primary Heritage: *“A Legacy Brewed Since 1945.”*
  - Cafe & Community: *“Brewed for Curious Minds.”*
  - Operational Scope: *“COFFEE • PATISSERIE • ROASTERS”*

---

## 2. Color System & Palettes

The color architecture is built using warm, organic, earthy tones directly inspired by the brand identity system:

### 2.1 Core Brand Swatches

| Token Name | Hex Code | Swatch | Semantic Role |
| :--- | :--- | :---: | :--- |
| **Forest Green** | `#0D4D31` | `■` | Primary brand tone, architectural signage, exterior facades, takeaway cups, solid buttons, dark trays, and high-contrast headlines. |
| **Warm Cream** | `#F5EBD7` | `■` | Foundational ambient canvas, tactile unbleached paper stock, and primary background surface. |
| **Saffron** | `#D1944A` | `■` | Active conversion triggers, checkout CTAs, roast highlights, crema accents, and notification badges. |
| **Sage** | `#9DB58A` | `■` | Secondary botanical tone, origin terroir highlights, organic seals, and subtle feature backdrops. |
| **Deep Forest** | `#083321` | `■` | Recessed containers, dock trays, footer backgrounds, and deep shadows. |
| **Pure White** | `#FFFFFF` | `■` | Elevated lot cards, dialog modals, crisp cup lids, and badge backgrounds. |

---

## 3. Typography Hierarchy

| Style Role | Font Family | Weight | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display & Headlines** | `Fraunces` / `Recoleta` | 700 / 800 / 900 Bold | `-0.02em` | Editorial hero headlines ("Mindful Drinks for Calm", "A Legacy Brewed Since 1945"), section titles, and modal headers. |
| **Body & Narrative** | `DM Sans` / `Inter` | 400 / 500 / 600 | `normal` | Editorial paragraphs, brewing instructions, tasting descriptors, and UI labels. |
| **Technical Specs** | `JetBrains Mono` | 500 / 700 Medium/Bold | `+0.05em` | Lot numbers, elevation (1,550m ASL), process types, prices, and heritage timestamps. |

---

### 2.2 Material & Semantic Token Architecture

#### Surface Hierarchy (Tonal Layering)
| Token | Hex | Role & Usage |
| :--- | :--- | :--- |
| `surface-container-lowest` | `#FFFFFF` | Elevated lot cards, crisp dialogs, illuminated popovers. |
| `surface-container-low` | `#F8F3ED` / `#FFF1EC` | Primary content panels, secondary cards, input containers. |
| `surface` / `surface-bright`| `#FEF9F3` / `#FFF8F6` | Ambient base viewport surface. |
| `surface-container` | `#F2EDE7` / `#FCEAE5` | Nested sections, grouping containers, subtle dividers. |
| `surface-container-high` | `#ECE7E2` / `#F6E5DF` | Section transitions, editorial footers, subtle card hovers. |
| `surface-container-highest` | `#E6E2DC` / `#F0DFD9` | Tertiary panels, inactive badge backgrounds, tags. |
| `surface-dim` | `#DED9D4` / `#E7D7D1` | Recessed canvas, scroll gutters, skeleton loaders. |

#### On-Surface & Typography Tokens
| Token | Hex | Role & Usage |
| :--- | :--- | :--- |
| `on-surface` | `#1D1B18` / `#221A16` | Primary editorial body text, headlines, high-emphasis icons. |
| `on-surface-variant` | `#4E4541` / `#55433A` | Secondary descriptions, captions, subheadings, unselected links. |
| `inverse-surface` | `#32302C` / `#382E2B` | Dark tooltips, floating notification toasts. |
| `inverse-on-surface` | `#F5F0EA` / `#FFEDE7` | Text on dark tooltips and toasts. |
| `outline` | `#807570` / `#887369` | Interactive borders, focus indicators. |
| `outline-variant` | `#D2C4BE` / `#DBC1B6` | Subtle 1px dividers, packaging deboss simulation (`rgba(38,27,22,0.08)`). |

#### Primary, Secondary & Tertiary System Roles
| Token Group | Primary (Espresso) | Secondary (Forest Sage) | Tertiary (Terracotta) |
| :--- | :--- | :--- | :--- |
| **Base** | `#261B16` / `#954313` | `#4A6B5D` / `#486457` | `#C85A32` / `#815026` |
| **On-Color** | `#FFFFFF` | `#FFFFFF` | `#FFFFFF` |
| **Container** | `#261B16` / `#B45B2A` | `#C6EBD9` / `#C7E7D6` | `#3C0D00` / `#9D683B` |
| **On-Container** | `#93827B` / `#FFFAF9` | `#4A6B5D` / `#4C695B` | `#D5643B` / `#FFFAF9` |
| **Fixed** | `#F3DED6` / `#FFDBCB` | `#C6EBD9` / `#CAEAD8` | `#FFDBCF` / `#FFDCC3` |
| **Fixed Dim** | `#D6C2BA` / `#FFB693` | `#ABCEBE` / `#AECEBD` | `#FFB59C` / `#FBB985` |
| **On-Fixed** | `#241914` / `#341000` | `#002116` / `#032016` | `#390C00` / `#2F1500` |
| **On-Fixed Variant** | `#52443E` / `#7A3000` | `#2D4D40` / `#304C40` | `#822801` / `#693C13` |

---

### 2.3 Dark Floating Dock Palette (Curved Island Component)

Used specifically for persistent floating tray navigators and quick-purchase anchors:
- **Island Surface:** `#231815` (95% opacity with `backdrop-blur-xl`)
- **Island Border:** `#3E2D26` (1px solid hairline)
- **Active Lot Card Fill:** `#2E201B` (Border: `primary` / `#954313` at 40% opacity)
- **Inactive Lot Card Fill:** `#271B17` (Hover: `#32231E`)
- **Thumbnail Vessel:** `#1A120F` with `#4A372F` rim
- **Shadow Signature:** `0px 16px 36px rgba(10, 5, 3, 0.35)`

---

## 3. Typography Architecture

The typography pairs classical serif elegance with modern human-centric clarity and technical precision.

### 3.1 Font Families

| Role | Font Family | Fallbacks | Intent |
| :--- | :--- | :--- | :--- |
| **Display & Editorial** | `Playfair Display` | Georgia, serif | Roastery heritage, hero storytelling, origin titles, literary authority. |
| **Interface & Longform** | `Plus Jakarta Sans`| Inter, system-ui, sans-serif | UI controls, product titles, descriptions, navigation, buttons. |
| **Data & Specifications** | `JetBrains Mono` | Menlo, monospace | Tasting scores, lot coordinates, altitude (MASL), pricing, roast metrics. |
| **Iconography** | `Material Symbols Outlined` | — | Micro-interactions, status cues, sensory badges. |

---

### 3.2 Type Scale & Style Matrix

| Style Token | Font Family | Size | Line Height | Weight | Letter Spacing | Case | Role & Application |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-hero` | Playfair Display | 56px | 64px | 600 | -0.02em | Sentence | Desktop Hero Statement, Brand Claims |
| `display-hero-mobile` | Playfair Display | 38px | 44px | 600 | -0.01em | Sentence | Mobile Hero Statement |
| `headline-lg` | Playfair Display | 40px | 48px | 500–600 | -0.01em | Sentence | Collection Headers, Origin Introductions |
| `headline-lg-mobile`| Playfair Display | 28px–30px | 36px–38px | 500–600 | Normal | Sentence | Mobile Section Titles |
| `headline-md` | Playfair Display | 26px–28px | 34px–36px | 500 | Normal | Sentence | Brand Logo, Category Headlines, Modal Titles |
| `headline-sm` | Playfair Display | 22px | 30px | 500 | Normal | Sentence | Secondary Features, Roast Profile Headers |
| `title-lg` | Plus Jakarta Sans | 18px | 26px | 600 | -0.01em | Sentence | Card Headings, Modal Section Titles |
| `title-sm` | Plus Jakarta Sans | 16px–18px | 24px | 600 | Normal | Sentence | Product Lot Titles, Navigation Anchors, CTAs |
| `body-lg` | Plus Jakarta Sans | 16px–18px | 26px–28px | 400 | Normal | Sentence | Editorial Intros, Provenance Statements |
| `body-md` | Plus Jakarta Sans | 14px–15px | 22px–24px | 400 | Normal | Sentence | Standard Body Copy, Lot Descriptions |
| `body-sm` | Plus Jakarta Sans | 12px–13px | 18px–20px | 400 | Normal | Sentence | Secondary Metadata, Disclaimers, Footers |
| `label-caps` | Plus Jakarta Sans | 11px | 16px | 700 | +0.12em | **ALL CAPS** | Highland Lot Badges, Processing Stamps, Seals |
| `label-md` | Plus Jakarta Sans | 12px | 16px | 600 | +0.06em | **ALL CAPS** | Filter Chips, Category Indicators |
| `label-data` | JetBrains Mono | 11px | 14px | 500 | +0.08em | Normal | Pricing, Elevation (1,550m ASL), Weight, Specs |

---

## 4. Layout, Spacing & Elevation Tokens

### 4.1 Responsive Grid & Container Geometry

```mermaid
flowchart LR
    A["Screen Viewport"] --> B{"Breakpoint"}
    B -->|"Desktop (>= 1024px)"| C["12 Columns\nMax-Width: 1320px\nMargins: 3.0rem\nGutters: 1.5rem"]
    B -->|"Tablet (768px - 1023px)"| D["8 Columns\nFluid Width\nMargins: 2.0rem\nGutters: 1.25rem"]
    B -->|"Mobile (< 768px)"| E["4 Columns\nFluid Width\nMargins: 1.25rem\nGutters: 1.0rem"]
```

- **Content Max-Width**: `1320px` (centered with auto margins).
- **Asymmetrical Editorial Split**: Desktop hero sections employ an intentional 4-column (text & order) / 5-column (visual hero & glow) / 3-column (stacked feature cards) arrangement.

### 4.2 Spacing Scale (Base-8 Rhythm)

| Token | Rem | Px | Primary Purpose |
| :--- | :--- | :--- | :--- |
| `space-xs` | `0.25rem` | 4px | Micro-spacing, pill badge padding, icon gap. |
| `space-sm` | `0.5rem` | 8px | Button inline spacing, tag gaps, subtitle margins. |
| `space-md` | `1.0rem` | 16px | Card internal padding, form input field gaps. |
| `space-lg` | `1.5rem`–`1.75rem`| 24px–28px | Card separation, section intra-grid spacing. |
| `space-xl` | `2.5rem`–`3.0rem`| 40px–48px | Column gutters, major block separation. |
| `space-2xl`| `4.0rem` | 64px | Major section vertical padding, page flow rhythm. |

### 4.3 Corner Radii (Pill-Dominant Geometry)

| Token | Value | Applied Components |
| :--- | :--- | :--- |
| `rounded-sm` | `0.5rem` (8px) | Small badge indicators, thumbnail frames. |
| `rounded-DEFAULT` | `1.0rem` (16px) | Standard feature enclosures, modal dialogues. |
| `rounded-md` | `1.25rem`–`1.5rem` (24px) | Product lot cards, recipe dossiers, brewing matrices. |
| `rounded-lg` | `2.0rem` (32px) | Large editorial quote panels, showcase modules. |
| `rounded-xl` | `3.0rem` (48px) | Visual backdrop halo framing containers. |
| `rounded-full` | `9999px` | **All interactive buttons**, search bars, filter chips, cart badges, floating bottom dock. |

### 4.4 Elevation & Depth Philosophy

1. **Tonal Layering Over Drop Shadows**: Primary lift is achieved by placing lighter containers (`#FFFFFF` or `#F4EFE6`) on the foundational Warm Cream canvas (`#FAF6F0`).
2. **Warm Ambient Espresso Shadow**: For elements that must float, avoid cold gray shadows. Use espresso-tinted shadows:
   - Floating Micro-Cards: `box-shadow: 0 4px 16px -2px rgba(26, 18, 15, 0.08);`
   - Floating Bottom Dock: `box-shadow: 0px 16px 36px rgba(10, 5, 3, 0.35);`
3. **Hairline Debossed Borders**: Replaces heavy dividing lines with tactile translucent strokes:
   - `border: 1px solid rgba(38, 27, 22, 0.08);` (Cards & panels)
   - `border: 1px solid rgba(38, 27, 22, 0.18);` (Secondary ghost buttons)

---

## 5. Component Hierarchies & Specifications

### 5.1 Top Navigation Bar (Shared Anchor)
- **Position**: `fixed top-0 left-0 w-full z-50`
- **Surface**: `#FAF6F0/85` with `backdrop-blur-md`
- **Border**: Bottom 1px hairline `border-outline-variant/30`
- **Elements**:
  - Left: Brand mark `font-headline-md` + subtitle `font-label-data` ("Est. 1945 Medan").
  - Center: Horizontal navigation links (`font-body-md`), active link marked with bottom 2px primary stroke.
  - Right: Rounded-full search input (`w-56`, background `#EEE7DC/70`) + Profile icon + Cart button with notification badge (`bg-primary text-white`).

### 5.2 Terroir Pill Badges & Heritage Seals
- **Highland Lot Badge**: Fully pill-shaped (`rounded-full`), background `rgba(78, 107, 93, 0.10)` (Sage tint), border `1px solid rgba(78, 107, 93, 0.20)`. Includes a pulsating 8px sage indicator dot (`animate-pulse`) + `font-label-caps` ("SUMATRA HIGHLAND LOT").
- **Circular Heritage Seal**: `aspect-ratio: 1/1; border-radius: 50%` with concentric hairline rings and stamped date ("EST. 1945").

### 5.3 Hero Showcase (3-Column Asymmetrical Grid)
- **Column 1 (4-Col)**: Terroir badge, `display-hero` headline with italic emphasis, `body-lg` provenance description, `label-data` price block (`Rp 154.000 / 227g Whole Bean`), primary CTA + roast profile secondary button, monospace single-estate origin proof.
- **Column 2 (5-Col)**: Visual halo spotlight (`w-[380px] h-[380px]` gentle floating animation `animate-float-gentle`), nested multi-tier sage/terracotta blur gradient, nitrogen-flushed pouch render, floating origin micro-card.
- **Column 3 (3-Col)**: Stacked feature pill cards (100% Peaberry G1, Probat Destoned, Halal MUI Certified) featuring icon circle vessels (`w-10 h-10`), `title-sm` titles, status tags, and `body-sm` copy.

### 5.4 Button System

```mermaid
flowchart TD
    Button["Button Types"] --> Primary["Primary CTA\n- Pill (rounded-full)\n- Fill: #B45B2A / #261B16\n- Text: #FAF6F0 (Warm Cream)\n- Hover: Darker Ochre / Terracotta\n- Active: scale-95"]
    Button --> Secondary["Secondary Ghost\n- Pill (rounded-full)\n- Border: 1px rgba(35,24,21,0.18)\n- Text: #221A16\n- Hover: bg-#F4EFE6\n- Icon: Forest Sage"]
    Button --> DockAdd["Dock Quick-Add\n- Pill / Text Action\n- Text: #ffb693 / #FAF6F0\n- Hover: Transition to 'Added ✓'"]
```

### 5.5 Floating Bottom Carousel Tray Dock
- **Container**: Floating curved island anchored at `fixed bottom-4 left-1/2 -translate-x-1/2 w-[94%] max-w-[1180px] z-40`.
- **Interior**: Background `#231815/95`, border `#3E2D26`, rounded-full, 36px shadow.
- **Chevrons**: Circular navigation buttons (`#2F211C` hover `#3E2D26`).
- **Product Tiles**:
  - Active Lot: `#2E201B` background with amber border and `ACTIVE` chip.
  - Inactive Lots: `#271B17` background with soft transition to `#32231E`.
  - Content: Bean thumbnail circle (`w-10 h-10`), lot title, price, processing method badge, and instant "Add to order +" action.

### 5.6 Editorial Footer
- **Surface**: `surface-container-high` (`#ECE7E2`) with top border `border-outline-variant/40`.
- **Layout**: Flex row on desktop, stacked on mobile. Contains 1945–2025 copyright attribution and navigational links (Provenance, Brew Guides, Wholesale Portal, Sustainability).

---

## 6. Ready-to-Use Tailwind Configuration

To replicate this exact design system in Tailwind CSS (v3 or v4), apply the following configuration block:

```javascript
// tailwind.config.js
module.exports = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        // Semantic Material Tokens
        "surface": "#fef9f3",
        "surface-bright": "#fff8f6",
        "surface-dim": "#ded9d4",
        "surface-variant": "#f0dfd9",
        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#fff1ec",
        "surface-container": "#fceae5",
        "surface-container-high": "#f6e5df",
        "surface-container-highest": "#f0dfd9",
        "on-surface": "#221a16",
        "on-surface-variant": "#55433a",
        "inverse-surface": "#382e2b",
        "inverse-on-surface": "#ffede7",
        
        // Brand Espresso (Primary)
        "primary": "#954313",
        "primary-container": "#b45b2a",
        "primary-fixed": "#ffdbcb",
        "primary-fixed-dim": "#ffb693",
        "on-primary": "#ffffff",
        "on-primary-container": "#fffaf9",
        "inverse-primary": "#ffb693",

        // Highland Terroir (Secondary - Forest Sage)
        "secondary": "#486457",
        "secondary-container": "#c7e7d6",
        "secondary-fixed": "#caead8",
        "secondary-fixed-dim": "#aecebd",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#4c695b",

        // Sun-Dried Cherry (Tertiary - Terracotta)
        "tertiary": "#815026",
        "tertiary-container": "#9d683b",
        "tertiary-fixed": "#ffdcc3",
        "tertiary-fixed-dim": "#fbb985",
        "on-tertiary": "#ffffff",
        "on-tertiary-container": "#fffaf9",

        // Borders & Outlines
        "outline": "#887369",
        "outline-variant": "#dbc1b6",
        
        // Dark Island Dock Palette
        "dock-surface": "#231815",
        "dock-border": "#3e2d26",
        "dock-card": "#271b17",
        "dock-card-active": "#2e201b"
      },
      fontFamily: {
        "display-hero": ["Playfair Display", "serif"],
        "headline": ["Playfair Display", "serif"],
        "body": ["Plus Jakarta Sans", "sans-serif"],
        "mono-data": ["JetBrains Mono", "monospace"]
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "md": "1.5rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      spacing: {
        "gutter": "1.5rem",
        "gutter-mobile": "1.0rem",
        "margin": "3.0rem",
        "margin-mobile": "1.25rem",
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1.0rem",
        "space-lg": "1.75rem",
        "space-xl": "3.0rem",
        "space-2xl": "4.0rem"
      }
    }
  }
};
```

---

## 7. Implementation Checklist

- [x] Extracted complete color palettes (Surface, Brand, Dock, Semantic roles).
- [x] Defined all typography rules, responsive scales, and font pairings.
- [x] Cataloged component hierarchies (Navigation, Hero, Badges, Lot Cards, Buttons, Floating Dock, Footer).
- [x] Established layout tokens, fluid grid system, and 8px rhythm guidelines.
- [x] Documented Tailwind CSS integration tokens.
