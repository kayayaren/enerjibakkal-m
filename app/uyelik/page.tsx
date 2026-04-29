import { User, Building, Lock } from "lucide-react";

export default function MembershipPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-[#0F172A] mb-4">Giriş Yap / Üye Ol</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Bireysel alışverişleriniz ve B2B bayi işlemleriniz için hesabınıza giriş yapın.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Bireysel Kullanıcı */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-center mb-6 text-[#1E40AF]">
            <User className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">Bireysel Üye</h2>
          
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">E-Posta</label>
              <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E40AF] outline-none" placeholder="ornek@mail.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Şifre</label>
              <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1E40AF] outline-none" placeholder="••••••••" />
            </div>
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300 text-[#1E40AF] focus:ring-[#1E40AF]" />
                <span>Beni Hatırla</span>
              </label>
              <a href="#" className="text-[#1E40AF] hover:underline">Şifremi Unuttum</a>
            </div>
            <button type="button" className="w-full bg-[#1E40AF] hover:bg-[#1e3a8a] text-white font-bold py-3 rounded-lg transition-colors mt-4">
              Giriş Yap
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-600">
            Hesabınız yok mu? <a href="#" className="text-[#F97316] font-bold hover:underline">Hemen Üye Olun</a>
          </div>
        </div>

        {/* Kurumsal / B2B */}
        <div className="bg-blue-50 p-8 rounded-2xl shadow-sm border border-blue-100">
          <div className="flex justify-center mb-6 text-[#F97316]">
            <Building className="w-12 h-12" />
          </div>
          <h2 className="text-2xl font-bold text-center mb-6 text-gray-900">B2B Bayi Girişi</h2>
          
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Vergi No / TCKN</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] outline-none" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Şifre</label>
              <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#F97316] outline-none" placeholder="••••••••" />
            </div>
            <button type="button" className="w-full bg-[#F97316] hover:bg-[#ea580c] text-white font-bold py-3 rounded-lg transition-colors mt-4 flex items-center justify-center gap-2">
              <Lock className="w-4 h-4" /> Bayi Sistemine Gir
            </button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-600">
            Bayimiz olmak ister misiniz? <a href="/bayilik-basvurusu" className="text-[#1E40AF] font-bold hover:underline">Bayilik Başvurusu</a>
          </div>
        </div>
      </div>
    </div>
  );
}
