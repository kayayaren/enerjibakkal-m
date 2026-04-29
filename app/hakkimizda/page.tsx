import Image from "next/image";
import { Users, Award, ShieldCheck, Zap } from "lucide-react";

export default function HakkimizdaPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO / ÜST BANNER */}
      <section className="relative w-full py-6 sm:py-10 bg-gradient-to-r from-gray-900 via-blue-900 to-black flex items-center justify-center overflow-hidden">
        {/* Subtle texture/overlay */}
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        
        <div className="relative z-10 text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F97316] tracking-tight mb-3">
            Hakkımızda
          </h1>
          <div className="w-16 h-1 bg-[#F97316] rounded-full"></div>
        </div>
      </section>

      {/* 2. ANA İÇERİK */}
      <section className="flex-1 bg-[#FAFAFA] py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
            {/* 3. 2 KOLON YAPI */}
            <div className="flex flex-col lg:flex-row">
              
              {/* Sol Taraf: Görsel */}
              <div className="lg:w-1/2 relative h-64 sm:h-96 lg:h-auto min-h-[400px]">
                <Image 
                  src="/about.jpg" 
                  alt="Enerji Bakkalım Kurumsal" 
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none"
                  priority
                />
                {/* Gradient mask for smooth blend on desktop */}
                <div className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
              </div>

              {/* Sağ Taraf: Metin */}
              <div className="lg:w-1/2 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
                
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1E40AF] mb-6">
                  ENERJİ BAKKALIM
                </h2>
                
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    <strong className="text-gray-900 font-bold">"Güneşten Elektriğe"</strong> sloganıyla yola çıkan firmamız, yenilenebilir enerji sektöründe yılların verdiği tecrübe ile müşterilerine en verimli, kaliteli ve ekonomik çözümleri sunmayı hedeflemektedir.
                  </p>
                  <p>
                    Bireysel ve kurumsal ihtiyaçlara yönelik güneş panelleri, invertörler, enerji depolama sistemleri ve daha birçok ekipmanın tedarikinde sektörün öncü firmalarından biriyiz.
                  </p>
                </div>

                {/* 5. ALT BİLGİ (Özellikler) */}
                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-gray-100">
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 bg-blue-50 rounded-xl text-[#1E40AF] group-hover:bg-[#1E40AF] group-hover:text-white transition-colors">
                      <Users className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-gray-800">Uzman Ekip</span>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 bg-orange-50 rounded-xl text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                      <Award className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-gray-800">Profesyonel Çözümler</span>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 bg-blue-50 rounded-xl text-[#1E40AF] group-hover:bg-[#1E40AF] group-hover:text-white transition-colors">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-gray-800">Güvenilir Tedarik</span>
                  </div>
                  <div className="flex items-center gap-4 group">
                    <div className="p-3 bg-orange-50 rounded-xl text-[#F97316] group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                      <Zap className="w-6 h-6" />
                    </div>
                    <span className="font-bold text-gray-800">Yüksek Performans</span>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
