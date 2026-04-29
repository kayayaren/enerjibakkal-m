"use client";

import { useState } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import FavoriteButton from "./FavoriteButton";

export default function AddToCartSection({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleIncrement = () => setQuantity((q) => q + 1);
  const handleDecrement = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-8 mt-auto">
      <div className="flex items-center border-2 border-gray-200 rounded-xl bg-white shrink-0 w-full sm:w-auto h-14">
        <button 
          onClick={handleDecrement}
          className="px-5 text-gray-500 hover:text-[#F97316] transition-colors h-full flex items-center justify-center"
        >
          <Minus className="w-5 h-5" />
        </button>
        <span className="font-bold text-lg text-gray-900 w-12 text-center">{quantity}</span>
        <button 
          onClick={handleIncrement}
          className="px-5 text-gray-500 hover:text-[#F97316] transition-colors h-full flex items-center justify-center"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
      <button 
        onClick={handleAddToCart}
        className="flex-1 bg-[#0F172A] hover:bg-[#F97316] text-white h-14 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-colors shadow-lg hover:shadow-xl group"
      >
        <ShoppingCart className="w-6 h-6 transition-transform group-hover:scale-110" />
        SEPETE EKLE
      </button>
      <FavoriteButton product={product} className="w-14 h-14 rounded-xl border-2 border-gray-200 shrink-0 hidden sm:flex" />
    </div>
  );
}
