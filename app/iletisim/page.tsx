import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAFA]">
      {/* 1. HERO / ÜST BANNER */}
      <section className="relative w-full py-6 sm:py-10 bg-gradient-to-r from-gray-900 via-blue-900 to-black flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="relative z-10 text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F97316] tracking-tight mb-3">
            İletişim
          </h1>
          <div className="w-16 h-1 bg-[#F97316] rounded-full"></div>
        </div>
      </section>

      {/* 2. ANA İÇERİK */}
      <section className="flex-1 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-[#1E40AF] mb-4">İletişim Bilgilerimiz</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Görüş, öneri ve talepleriniz için bize aşağıdaki iletişim kanallarından ulaşabilirsiniz. Ekibimiz en kısa sürede size dönüş yapacaktır.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-[#1E40AF]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Adres</h3>
                <p className="text-gray-600">İhsaniye Mahallesi 4917 Sk. No:4/A Akdeniz/Mersin</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-[#1E40AF]">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Telefon / WhatsApp</h3>
                <a href="tel:05372753469" className="text-gray-600 hover:text-[#F97316]">0537 275 34 69</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-[#1E40AF]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">E-Posta</h3>
                <a href="mailto:info@enerjibakkalim.com" className="text-gray-600 hover:text-[#F97316]">info@enerjibakkalim.com</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-3 rounded-lg text-[#1E40AF]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">Çalışma Saatleri</h3>
                <p className="text-gray-600">Pazartesi - Cumartesi: 09:00 - 18:00</p>
              </div>
            </div>
          </div>

        </div>

        {/* Map */}
        <div className="space-y-8">
          <div className="h-full min-h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-sm">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.483489812423!2d34.6295551!3d36.8066567!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1527f3b392182b8b%3A0x6a2df85e82b7b5!2sİhsaniye%2C%204917.%20Sk.%20No%3A4%20A%2C%2033060%20Akdeniz%2FMersin!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
        </div>
      </section>
    </div>
  );
}
