"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import ProductCard from "@/components/ProductCard";

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {favorites.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center text-center min-h-[50vh]">
            <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-6">
              <Heart className="w-12 h-12" />
            </div>
            <h1 className="text-3xl font-extrabold text-[#0F172A] mb-4">Favorileriniz Boş</h1>
            <p className="text-gray-500 text-lg mb-8 max-w-md">
              Henüz favorilerinize ürün eklemediniz. İlgilendiğiniz ürünlerdeki kalp ikonuna tıklayarak onları burada biriktirebilirsiniz.
            </p>
            <Link 
              href="/urunler" 
              className="bg-[#1E40AF] hover:bg-[#1e3a8a] text-white px-8 py-4 rounded-xl font-bold transition-colors"
            >
              Alışverişe Başla
            </Link>
          </div>
        ) : (
          <div>
            <h1 className="text-3xl font-extrabold text-[#0F172A] mb-8">Favorilerim ({favorites.length})</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {favorites.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
