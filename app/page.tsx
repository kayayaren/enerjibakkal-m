import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Zap, Shield, Truck, PhoneCall } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import HeroSlider from "@/components/HeroSlider";
import { CATEGORIES, PRODUCTS } from "@/data/products";

export default function Home() {
  const featuredProducts = PRODUCTS.filter(p => p.isFeatured).slice(0, 8);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Dynamic Hero Slider */}
      <HeroSlider />

      {/* Features/Trust Section */}
      <section className="bg-[#111111] py-16 border-b border-[#f59e0b]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-4 group cursor-default">
              <div className="bg-[#f59e0b]/10 p-4 rounded-full transition-all duration-300 group-hover:bg-[#f59e0b]/20 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <Shield className="w-8 h-8 text-[#F97316] group-hover:text-[#ea580c] transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-0.5">Güvenilir Markalar</h3>
                <p className="text-sm text-gray-400">Orijinal ve garantili ürünler</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group cursor-default">
              <div className="bg-[#f59e0b]/10 p-4 rounded-full transition-all duration-300 group-hover:bg-[#f59e0b]/20 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <Truck className="w-8 h-8 text-[#F97316] group-hover:text-[#ea580c] transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-0.5">Hızlı Teslimat</h3>
                <p className="text-sm text-gray-400">Tüm Türkiye'ye kargo</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group cursor-default">
              <div className="bg-[#f59e0b]/10 p-4 rounded-full transition-all duration-300 group-hover:bg-[#f59e0b]/20 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <Zap className="w-8 h-8 text-[#F97316] group-hover:text-[#ea580c] transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-0.5">Yüksek Performans</h3>
                <p className="text-sm text-gray-400">Verimli enerji çözümleri</p>
              </div>
            </div>
            <div className="flex items-center gap-4 group cursor-default">
              <div className="bg-[#f59e0b]/10 p-4 rounded-full transition-all duration-300 group-hover:bg-[#f59e0b]/20 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                <PhoneCall className="w-8 h-8 text-[#F97316] group-hover:text-[#ea580c] transition-colors" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-0.5">Uzman Desteği</h3>
                <p className="text-sm text-gray-400">Satış öncesi ve sonrası</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-bold tracking-[0.25em] text-[#F97316] uppercase mb-3">
              KATEGORİLER
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-950 mb-6">
              Öne Çıkan Koleksiyonlar
            </h2>
            <div className="w-20 h-1 bg-[#F97316] rounded-full mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((category) => (
              <Link 
                key={category.id} 
                href={`/urunler?kategori=${category.id}`}
                className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ease-out hover:-translate-y-2 bg-white aspect-[4/5] block"
              >
                <Image 
                  src={category.image} 
                  alt={category.name} 
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-center h-full">
                  <h3 className="text-white font-bold text-2xl md:text-3xl text-center drop-shadow-md leading-tight">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex flex-col items-center justify-center mb-8 sm:mb-12 gap-4">
            <h2 className="text-3xl font-bold text-[#0F172A] text-center">Sizin İçin Seçtiklerimiz</h2>
            <Link href="/urunler" className="sm:absolute sm:right-0 sm:bottom-1 text-[#1E40AF] font-medium hover:text-[#F97316] transition-colors flex items-center gap-1">
              Tümünü Gör <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
