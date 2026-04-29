
"use client";
import { Send } from "lucide-react";




import { supabase } from "@/lib/supabase";
import { useState } from "react";

export default function BayilikBasvurusuPage() {

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const [formData, setFormData] = useState({
    firma_unvani: "",
    yetkili_ad_soyad: "",
    telefon: "",
    email: "",
    faaliyet_alani: "",
    vergi_dairesi: "",
    vergi_no: "",
    adres: "",
    mesaj: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const { error } = await supabase
        .from("bayilik_basvurulari")
        .insert([formData]);

      if (error) {
        console.log("Supabase Hatası:", error);
        setStatus("error");
        setErrorMessage(error.message || "Başvuru gönderilirken bir hata oluştu.");
      } else {
        setStatus("success");
        setFormData({
          firma_unvani: "",
          yetkili_ad_soyad: "",
          telefon: "",
          email: "",
          faaliyet_alani: "",
          vergi_dairesi: "",
          vergi_no: "",
          adres: "",
          mesaj: "",
        });
      }
    } catch (err: any) {
      console.log("Beklenmeyen Hata:", err);
      setStatus("error");
      setErrorMessage(err.message || "Sunucu ile bağlantı kurulamadı.");
    }
  };


  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO / ÜST BANNER */}
      <section className="relative w-full py-6 sm:py-10 bg-gradient-to-r from-gray-900 via-blue-900 to-black flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="relative z-10 text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F97316] tracking-tight mb-3">
            Bayilik Başvurusu
          </h1>
          <div className="w-16 h-1 bg-[#F97316] rounded-full"></div>
        </div>
      </section>




      {/* ANA İÇERİK */}
      <section className="flex-1 py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-10">
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Enerji Bakkalım yetkili bayisi olmak için aşağıdaki formu doldurunuz. Başvurunuz değerlendirildikten sonra size dönüş yapılacaktır.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-lg border border-gray-100">
            
            {status === "success" ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-3xl font-extrabold text-gray-900">Formunuz Başarıyla Gönderildi!</h3>
                <p className="text-lg text-gray-600 max-w-lg mx-auto">
                  Bayilik başvurunuz bize ulaştı. İlginiz için teşekkür ederiz. Uzman ekibimiz başvurunuzu değerlendirip en kısa sürede sizinle iletişime geçecektir.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-8 px-8 py-3 bg-[#1E40AF] hover:bg-[#1e3a8a] text-white font-bold rounded-xl transition-colors"
                >
                  Yeni Başvuru Yap
                </button>
              </div>
            ) : (
              <>
                {status === "error" && (
                  <div className="mb-8 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-center">
                    <p className="font-bold mb-1">Bir sorun oluştu!</p>
                    <p className="text-sm">{errorMessage}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">

              {/* Firma Ünvanı - Full Width */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Firma Ünvanı</label>
                <input
                  type="text"
                  name="firma_unvani"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400"
                  placeholder="Şirketinizin tam ünvanı"
                  value={formData.firma_unvani}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* 2-Column Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Yetkili Adı Soyadı</label>
                  <input
                    type="text"
                    name="yetkili_ad_soyad"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400"
                    placeholder="Adınız Soyadınız"
                    value={formData.yetkili_ad_soyad}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Telefon Numarası</label>
                  <input
                    type="text"
                    name="telefon"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400"
                    placeholder="05XX XXX XX XX"
                    value={formData.telefon}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              {/* 2-Column Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">E-posta Adresi</label>
                  <input
                    type="email"
                    name="email"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400"
                    placeholder="ornek@sirket.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Faaliyet Alanı</label>
                  <input
                    type="text"
                    name="faaliyet_alani"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400"
                    placeholder="Örn: Elektrik, İnşaat, Mühendislik..."
                    value={formData.faaliyet_alani}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* 2-Column Row 3 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Vergi Dairesi</label>
                  <input
                    type="text"
                    name="vergi_dairesi"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400"
                    placeholder="Vergi Dairesi"
                    value={formData.vergi_dairesi}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Vergi No / TC Kimlik No</label>
                  <input
                    type="text"
                    name="vergi_no"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400"
                    placeholder="Vergi Numarası"
                    value={formData.vergi_no}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Açık Adres - Full Width Textarea */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Açık Adres</label>
                <textarea
                  rows={3}
                  name="adres"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400 resize-none"
                  placeholder="Firma adres bilgileri..."
                  value={formData.adres}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Mesaj / Ek Bilgi - Full Width Textarea */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Mesaj / Ek Bilgi</label>
                <textarea
                  rows={4}
                  name="mesaj"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316] outline-none transition-colors text-gray-800 placeholder:text-gray-400 resize-none"
                  placeholder="Bayilik başvurunuzla ilgili eklemek istedikleriniz..."
                  value={formData.mesaj}
                  onChange={handleChange}
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-8 flex justify-center">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full md:w-[85%] px-10 py-3.5 bg-[#F97316] hover:bg-[#ea580c] disabled:opacity-70 disabled:hover:scale-100 hover:scale-[1.02] text-white font-extrabold text-lg tracking-wide rounded-full transition-all duration-300 shadow-xl shadow-orange-500/20 uppercase"
                >
                  {status === "loading" ? "GÖNDERİLİYOR..." : "BAŞVURUYU GÖNDER"}
                </button>
              </div>

                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
