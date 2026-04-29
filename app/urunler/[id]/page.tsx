import { PRODUCTS } from "@/data/products";
import { notFound } from "next/navigation";
import { Shield, Truck, RotateCcw, Star, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import AddToCartSection from "@/components/AddToCartSection";

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // Derived dummy data for layout
  const brand = product.features["Marka"] || "Enerji Bakkalım";
  const sku = `SKU-${product.id.toUpperCase()}`;
  const priceWithoutVat = (product.price / 1.2).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const discountRate = product.oldPrice ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100) : 0;

  return (
    <div className="min-h-screen pt-8 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="text-sm mb-6 sm:mb-8 text-gray-500">
          <ol className="list-none p-0 inline-flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#F97316] transition-colors">Ana Sayfa</Link></li>
            <li>/</li>
            <li><Link href="/urunler" className="hover:text-[#F97316] transition-colors">Ürünler</Link></li>
            <li>/</li>
            <li className="text-gray-900 font-medium truncate">{product.name}</li>
          </ol>
        </nav>

        {/* Main Product Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-12">
          <div className="flex flex-col lg:flex-row">
            
            {/* Left: Image */}
            <div className="w-full lg:w-1/2 p-6 sm:p-10 lg:border-r border-gray-100 flex items-center justify-center relative bg-white">
              {discountRate > 0 && (
                <div className="absolute top-6 left-6 z-10 bg-[#F97316] text-white text-sm font-bold px-3 py-1.5 rounded-md shadow-sm">
                  %{discountRate} İndirim
                </div>
              )}
              <div className="relative w-full aspect-square max-w-lg mx-auto">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            {/* Right: Details */}
            <div className="w-full lg:w-1/2 p-6 sm:p-10 flex flex-col">
              
              {/* Brand & Stock */}
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">{brand}</span>
                <span className="flex items-center gap-1.5 text-sm font-medium text-[#25D366] bg-green-50 px-3 py-1 rounded-full">
                  <Check className="w-4 h-4" /> Stokta Mevcut
                </span>
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mb-4 leading-tight">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex text-yellow-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current text-gray-300" />
                </div>
                <span className="text-sm text-gray-500 font-medium cursor-pointer hover:text-[#F97316] transition-colors">
                  0 yorum
                </span>
              </div>

              {/* Price Area */}
              <div className="mb-8 p-6 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-end gap-4 mb-2">
                  <span className="text-4xl sm:text-5xl font-extrabold text-[#F97316]">
                    {product.price.toLocaleString("tr-TR")} ₺
                  </span>
                  {product.oldPrice && (
                    <span className="text-xl text-gray-400 line-through font-medium mb-1">
                      {product.oldPrice.toLocaleString("tr-TR")} ₺
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-500 font-medium">
                  KDV Hariç: {priceWithoutVat} ₺
                </div>
              </div>

              {/* Meta Info */}
              <div className="grid grid-cols-2 gap-y-4 text-sm text-gray-600 mb-8">
                <div>
                  <span className="font-semibold text-gray-900 block mb-1">Marka:</span>
                  {brand}
                </div>
                <div>
                  <span className="font-semibold text-gray-900 block mb-1">Stok Kodu:</span>
                  {sku}
                </div>
              </div>

              {/* Actions */}
              <AddToCartSection product={product} />

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-6">
                <div className="flex flex-col items-center justify-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-[#1E40AF]">
                    <Shield className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-gray-600">Güvenli Alışveriş</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-[#F97316]">
                    <Truck className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-gray-600">Hızlı Kargo</span>
                </div>
                <div className="flex flex-col items-center justify-center text-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-[#25D366]">
                    <RotateCcw className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-gray-600">Kolay İade</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Tabs/Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: Product Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-10">
              <h2 className="text-2xl font-extrabold text-[#0F172A] mb-6 pb-4 border-b border-gray-100">
                Ürün Bilgisi
              </h2>
              <div className="prose prose-blue max-w-none text-gray-600 mb-8">
                <p className="text-lg leading-relaxed">{product.description}</p>
                <p>
                  Enerji Bakkalım güvencesiyle sunulan bu ürün, yüksek performans ve uzun ömürlülük standartlarına uygun olarak tasarlanmıştır. Güneş enerjisi sistemlerinizde maksimum verim elde etmek için idealdir.
                </p>
              </div>

              <h3 className="text-xl font-bold text-[#0F172A] mb-4">Teknik Özellikler</h3>
              <div className="overflow-hidden border border-gray-200 rounded-xl">
                <table className="w-full text-left text-sm text-gray-600">
                  <tbody className="divide-y divide-gray-200">
                    <tr className="hover:bg-gray-50 transition-colors">
                      <th className="px-6 py-4 font-bold text-gray-900 bg-gray-50/50 w-1/3">Marka</th>
                      <td className="px-6 py-4 font-medium">{brand}</td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <th className="px-6 py-4 font-bold text-gray-900 bg-gray-50/50 w-1/3">Stok Kodu</th>
                      <td className="px-6 py-4 font-medium">{sku}</td>
                    </tr>
                    {Object.entries(product.features).map(([key, value]) => (
                      <tr key={key} className="hover:bg-gray-50 transition-colors">
                        <th className="px-6 py-4 font-bold text-gray-900 bg-gray-50/50 w-1/3">
                          {key}
                        </th>
                        <td className="px-6 py-4 font-medium">
                          {value}
                        </td>
                      </tr>
                    ))}
                    <tr className="hover:bg-gray-50 transition-colors">
                      <th className="px-6 py-4 font-bold text-gray-900 bg-gray-50/50 w-1/3">Kullanım Alanı</th>
                      <td className="px-6 py-4 font-medium">Güneş Enerjisi Sistemleri, Endüstriyel, Evsel</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right: Reviews */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 sticky top-24">
              <h2 className="text-xl font-extrabold text-[#0F172A] mb-6 pb-4 border-b border-gray-100">
                Ürün Değerlendirmeleri
              </h2>
              
              <div className="flex flex-col items-center justify-center py-8 text-center bg-gray-50 rounded-xl border border-dashed border-gray-200 mb-6">
                <div className="text-4xl font-black text-[#0F172A] mb-2">0.0</div>
                <div className="flex text-gray-300 mb-2">
                  <Star className="w-6 h-6 fill-current" />
                  <Star className="w-6 h-6 fill-current" />
                  <Star className="w-6 h-6 fill-current" />
                  <Star className="w-6 h-6 fill-current" />
                  <Star className="w-6 h-6 fill-current" />
                </div>
                <p className="text-gray-500 font-medium">Henüz değerlendirme yok</p>
              </div>

              <button className="w-full border-2 border-[#1E40AF] text-[#1E40AF] hover:bg-[#1E40AF] hover:text-white py-3 rounded-xl font-bold transition-colors">
                İlk Yorumu Sen Yap
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
