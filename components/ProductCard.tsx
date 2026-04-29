"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/data/products";
import FavoriteButton from "./FavoriteButton";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden group flex flex-col h-full relative">
      <FavoriteButton product={product} className="absolute top-3 right-3 p-2.5 rounded-full shadow-sm" />
      <Link href={`/urunler/${product.id}`} className="relative h-48 w-full overflow-hidden block">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        {product.oldPrice && (
          <span className="absolute top-3 left-3 bg-[#F97316] text-white text-xs font-bold px-2 py-1 rounded">
            İndirim
          </span>
        )}
      </Link>
      
      <div className="p-4 flex flex-col flex-1">
        <Link href={`/urunler/${product.id}`} className="block mb-2 flex-1">
          <h3 className="font-semibold text-gray-800 line-clamp-2 hover:text-[#1E40AF] transition-colors">
            {product.name}
          </h3>
        </Link>
        
        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-xl font-bold text-[#1E40AF]">{product.price.toLocaleString("tr-TR")} ₺</span>
            {product.oldPrice && (
              <span className="text-sm text-gray-400 line-through">{product.oldPrice.toLocaleString("tr-TR")} ₺</span>
            )}
          </div>
          
          <div className="flex flex-col gap-2">
            <button 
              onClick={(e) => {
                e.preventDefault();
                addToCart(product);
              }}
              className="w-full bg-[#1E40AF] hover:bg-[#1e3a8a] text-white py-2 rounded-lg flex items-center justify-center gap-2 font-medium transition-colors"
            >
              <ShoppingCart className="w-4 h-4" />
              Sepete Ekle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
