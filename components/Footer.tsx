import Link from "next/link";
import { Sun, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white pt-16 pb-8 border-t-4 border-[#F97316]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand & Info */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Sun className="h-8 w-8 text-[#F97316]" />
              <span className="font-bold text-2xl tracking-tight text-white">
                ENERJİ <span className="text-[#F97316]">BAKKALIM</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm">
              GÜNEŞTEN ELEKTRİĞE - Güvenilir ve Teknolojik Çözümler. Enerji ihtiyaçlarınızı en verimli şekilde karşılıyoruz.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-gray-400 hover:text-[#F97316] transition-colors font-medium">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-[#F97316] transition-colors font-medium">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-[#F97316] transition-colors font-medium">Twitter</a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-[#F97316]">İletişim</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex gap-3">
                <MapPin className="w-5 h-5 text-[#1E40AF] shrink-0" />
                <span>İhsaniye Mahallesi 4917 Sk. No:4/A Akdeniz/Mersin</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-[#1E40AF] shrink-0" />
                <a href="tel:05372753469" className="hover:text-white transition-colors">0537 275 34 69</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-[#1E40AF] shrink-0" />
                <a href="mailto:info@enerjibakkalim.com" className="hover:text-white transition-colors">info@enerjibakkalim.com</a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-[#F97316]">Hızlı Linkler</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/urunler" className="hover:text-white transition-colors">Tüm Ürünler</Link></li>
              <li><Link href="/cozumlerimiz" className="hover:text-white transition-colors">Çözümlerimiz</Link></li>
              <li><Link href="/kampanyalar" className="hover:text-white transition-colors">Kampanyalar</Link></li>
              <li><Link href="/hakkimizda" className="hover:text-white transition-colors">Hakkımızda</Link></li>
              <li><Link href="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Legal Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-[#F97316]">Müşteri Hizmetleri</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><Link href="/kvkk" className="hover:text-white transition-colors">KVKK Aydınlatma Metni</Link></li>
              <li><Link href="/iptal-iade" className="hover:text-white transition-colors">İptal ve İade Koşulları</Link></li>
              <li><Link href="/mesafeli-satis" className="hover:text-white transition-colors">Mesafeli Satış Sözleşmesi</Link></li>
              <li><Link href="/cerez-politikasi" className="hover:text-white transition-colors">Çerez Politikası</Link></li>
              <li><Link href="/sss" className="hover:text-white transition-colors">Sıkça Sorulan Sorular</Link></li>
              <li><Link href="/banka-hesaplari" className="hover:text-white transition-colors">Banka Hesap Numaraları</Link></li>
            </ul>
          </div>
        </div>

        {/* Integrations Placeholder */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xs text-gray-500 uppercase tracking-widest">Güvenli Ödeme Altyapısı</span>
            <div className="flex gap-4 opacity-75">
              <span className="bg-white/10 px-3 py-1 rounded text-sm font-semibold">PayTR</span>
              <span className="bg-white/10 px-3 py-1 rounded text-sm font-semibold text-[#FF004A]">Tosla</span>
            </div>
          </div>
          
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xs text-gray-500 uppercase tracking-widest">Kargo & Teslimat</span>
            <div className="flex gap-4 opacity-75">
              <span className="bg-white/10 px-3 py-1 rounded text-sm font-semibold">Yurtiçi Kargo</span>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-xs text-gray-500 uppercase tracking-widest">Pazaryerleri</span>
            <div className="flex gap-4 opacity-75">
              <span className="bg-white/10 px-3 py-1 rounded text-sm font-semibold text-[#F27A1A]">Trendyol</span>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Enerji Bakkalım. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  );
}
