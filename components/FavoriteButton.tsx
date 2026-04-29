"use client";

import { Heart } from "lucide-react";
import { Product } from "@/data/products";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoriteButton({ product, className = "" }: { product: Product, className?: string }) {
  const { toggleFavorite, isFavorite } = useFavorites();
  const favorited = isFavorite(product.id);

  return (
    <button 
      onClick={(e) => {
        e.preventDefault();
        toggleFavorite(product);
      }}
      className={`z-10 bg-white border border-gray-100 flex items-center justify-center transition-all hover:scale-110 hover:shadow-md ${className}`}
      aria-label="Favorilere Ekle"
    >
      <Heart className={`w-5 h-5 transition-colors ${favorited ? "fill-red-500 text-red-500" : "text-gray-400 hover:text-red-500"}`} />
    </button>
  );
}
