"use client";

import Link from "next/link";
import { ShoppingCart, Trash2, Plus, Minus } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-extrabold text-[#0F172A] mb-8">Sepetim</h1>
        
        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center text-center min-h-[50vh]">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 mb-6">
              <ShoppingCart className="w-12 h-12" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0F172A] mb-4">Sepetiniz şu an boş</h2>
            <p className="text-gray-500 text-lg mb-8 max-w-md">
              Alışveriş sepetinizde ürün bulunmamaktadır. İhtiyacınız olan güneş enerjisi sistemlerini hemen keşfedin.
            </p>
            <Link 
              href="/urunler" 
              className="bg-[#F97316] hover:bg-[#ea580c] text-white px-8 py-4 rounded-xl font-bold transition-colors"
            >
              Alışverişe Başla
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Cart Items List */}
            <div className="w-full lg:w-2/3 space-y-4">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8">
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                  <h2 className="text-xl font-bold text-[#0F172A]">Sepetteki Ürünler ({cart.length})</h2>
                  <button 
                    onClick={clearCart}
                    className="text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
                  >
                    Sepeti Temizle
                  </button>
                </div>
                
                <div className="divide-y divide-gray-100">
                  {cart.map((item) => (
                    <div key={item.id} className="py-6 flex flex-col sm:flex-row gap-6 items-center">
                      <div className="w-24 h-24 bg-gray-50 rounded-xl relative overflow-hidden shrink-0 border border-gray-100">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 text-center sm:text-left">
                        <Link href={`/urunler/${item.id}`} className="text-lg font-bold text-[#0F172A] hover:text-[#1E40AF] transition-colors line-clamp-2 mb-2">
                          {item.name}
                        </Link>
                        <div className="text-[#F97316] font-bold text-xl">
                          {item.price.toLocaleString("tr-TR")} ₺
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center border border-gray-200 rounded-lg h-10 w-28 bg-white shrink-0">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-3 text-gray-500 hover:text-[#F97316] transition-colors h-full flex items-center justify-center"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-bold text-gray-900 flex-1 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 text-gray-500 hover:text-[#F97316] transition-colors h-full flex items-center justify-center"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors"
                          aria-label="Ürünü Sil"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="w-full lg:w-1/3">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 sticky top-24">
                <h2 className="text-xl font-bold text-[#0F172A] mb-6 pb-4 border-b border-gray-100">Sipariş Özeti</h2>
                <div className="space-y-4 text-gray-600 mb-6">
                  <div className="flex justify-between items-center">
                    <span>Ürünler Ara Toplamı</span>
                    <span className="font-medium text-gray-900">{cartTotal.toLocaleString("tr-TR")} ₺</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Kargo Ücreti</span>
                    <span className="font-medium text-[#25D366]">Ücretsiz</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>KDV (%20)</span>
                    <span className="font-medium text-gray-900">{(cartTotal * 0.20).toLocaleString("tr-TR")} ₺</span>
                  </div>
                </div>
                <div className="border-t border-gray-100 pt-4 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="font-bold text-gray-900">Genel Toplam</span>
                    <div className="text-right">
                      <span className="text-3xl font-extrabold text-[#F97316] block">
                        {(cartTotal * 1.20).toLocaleString("tr-TR")} ₺
                      </span>
                      <span className="text-xs text-gray-400">KDV Dahil</span>
                    </div>
                  </div>
                </div>
                <button className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-4 rounded-xl font-bold text-lg transition-colors shadow-lg hover:shadow-xl">
                  Alışverişi Tamamla
                </button>
                <Link href="/urunler" className="w-full block text-center mt-4 text-[#1E40AF] font-medium hover:underline">
                  Alışverişe Devam Et
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
