"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ProductDock } from "@/components/ProductDock";
import { HeritageTrust } from "@/components/HeritageTrust";
import { ProductCatalog } from "@/components/ProductCatalog";
import { OriginsAtlas } from "@/components/OriginsAtlas";
import { ForBusiness } from "@/components/ForBusiness";
import { WhereToBuy } from "@/components/WhereToBuy";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { PRODUCTS, Product } from "@/data/products";

export default function Home() {
  const [activeProduct, setActiveProduct] = useState<Product>(PRODUCTS[0]);

  return (
    <div className="relative min-h-screen bg-[#F5EBD7] text-[#0D4D31] overflow-x-hidden flex flex-col justify-between selection:bg-[#0D4D31] selection:text-[#F5EBD7]">
      {/* Ambient background watermark texture in Forest Green (#0D4D31) and Saffron (#D1944A) */}
      <div className="fixed inset-0 pointer-events-none opacity-25 z-0">
        <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-gradient-to-bl from-[#0D4D31]/10 via-[#9DB58A]/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-[#D1944A]/15 via-[#0D4D31]/10 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Sticky Translucent Cream Header with Original AWI Logo */}
        <Navbar />

        {/* Section 1 — Hero Experience & Product Dock Tray */}
        <main className="flex-1 flex flex-col justify-center min-h-[calc(100vh-80px)]">
          <Hero activeProduct={activeProduct} />
          <ProductDock
            activeProduct={activeProduct}
            onSelectProduct={(p) => setActiveProduct(p)}
          />
        </main>

        {/* Section 2 — Heritage, Generational Lineage & German PROBAT Roasting */}
        <HeritageTrust />

        {/* Section 3 — Curated Coffee Offerings (Single Origins & Signature Blends) */}
        <ProductCatalog />

        {/* Section 4 — Explore Indonesian Coffee Origins (Interactive Atlas) */}
        <OriginsAtlas />

        {/* Section 5 — For Business (Café Owners, Wholesale & International Export) */}
        <ForBusiness />

        {/* Section 6 — Regional Fulfillment & Physical Outlets (Medan, Jakarta, Surabaya) */}
        <WhereToBuy />

        {/* Section 7 — Archival Roastery Footer */}
        <Footer />
      </div>

      {/* Slide-out Roastery Cart Drawer */}
      <CartDrawer />
    </div>
  );
}
