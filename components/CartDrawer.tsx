"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, updateQuantity, removeItem, totalPrice, totalCount } = useCart();

  const formattedTotal = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(totalPrice);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 cursor-pointer"
          />

          {/* Slide-out Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#F5EBD7] border-l-2 border-[#0D4D31]/20 shadow-2xl z-50 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b-2 border-[#0D4D31]/10 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-[#0D4D31] flex items-center justify-center text-[#F5EBD7] shadow-sm">
                  <ShoppingBag className="w-5 h-5 text-[#D1944A]" />
                </div>
                <div>
                  <h2 className="font-serif font-bold text-xl text-[#0D4D31]">Your Roastery Bag</h2>
                  <p className="font-mono text-[11px] text-[#0D4D31]/70 font-semibold">
                    {totalCount} {totalCount === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-[#0D4D31]/10 text-[#0D4D31] transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#0D4D31]/10">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-[#0D4D31]/10 flex items-center justify-center text-[#0D4D31] mb-4">
                    <ShoppingBag className="w-8 h-8 text-[#D1944A]" />
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#0D4D31] mb-1">Your bag is empty</h3>
                  <p className="font-sans text-sm text-[#0D4D31]/75 font-medium max-w-xs">
                    Explore our Warung Kopi AWI menu and specialty North Sumatran beans.
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-[16px] text-[#0D4D31] truncate">
                        {item.name}
                      </h4>
                      <p className="font-mono text-[11px] text-[#0D4D31]/70 mt-0.5 font-medium">
                        {item.formattedPrice} • {item.weight}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2.5 mt-2.5">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="w-7 h-7 rounded-full bg-white border-2 border-[#0D4D31] flex items-center justify-center text-[#0D4D31] hover:bg-[#D1944A] hover:text-[#083321] transition-colors shadow-sm"
                        >
                          <Minus className="w-3 h-3 stroke-[3]" />
                        </button>
                        <span className="font-mono text-xs font-bold text-[#0D4D31] w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="w-7 h-7 rounded-full bg-white border-2 border-[#0D4D31] flex items-center justify-center text-[#0D4D31] hover:bg-[#D1944A] hover:text-[#083321] transition-colors shadow-sm"
                        >
                          <Plus className="w-3 h-3 stroke-[3]" />
                        </button>
                      </div>
                    </div>

                    {/* Total for item & delete */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="font-serif text-base font-bold text-[#0D4D31]">
                        Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-[#0D4D31]/50 hover:text-[#D1944A] transition-colors p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer / Checkout */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t-2 border-[#0D4D31]/10 bg-[#EAE0CD] flex flex-col space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="font-serif text-sm font-semibold text-[#0D4D31]">Subtotal (Taxes incl.)</span>
                  <span className="font-serif text-2xl font-bold text-[#0D4D31]">{formattedTotal}</span>
                </div>
                <button
                  onClick={() => alert("Proceeding to secure roast checkout!")}
                  className="w-full py-3.5 px-6 rounded-full bg-[#0D4D31] hover:bg-[#176342] text-[#F5EBD7] font-serif font-bold text-base flex items-center justify-center space-x-2 shadow-forest-sm hover:shadow-warm transition-all"
                >
                  <span>Checkout Order</span>
                  <ArrowRight className="w-5 h-5 text-[#D1944A] stroke-[3]" />
                </button>
                <p className="font-mono text-[10px] text-center text-[#0D4D31]/70 font-semibold">
                  Nitrogen-flushed within 24h of roast • Shipped fresh worldwide
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
