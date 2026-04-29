"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, User, Heart, Menu, X, ChevronDown, Sun } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount } = useCart();
  const { favoritesCount } = useFavorites();
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/urunler?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsMobileMenuOpen(false);
    }
  };

  const categories = [
    { 
      name: "Solar Paketler", 
      href: "/urunler?kategori=hazir-paketler", 
      hasDropdown: true,
      subItems: [
        { name: "Offgrid Paketler (Akülü Sistemler)", href: "/urunler" },
        { name: "Ongrid Paketler", href: "/urunler" },
        { name: "Tarımsal Sulama Paketleri", href: "/urunler" },
        { name: "Hibrit Paketler", href: "/urunler" },
        { name: "Karavan Paketler", href: "/urunler" },
      ]
    },
    { 
      name: "Solar Komponentler", 
      href: "/urunler?kategori=komponentler", 
      hasDropdown: true,
      subItems: [
        { name: "Offgrid İnverterler", href: "/urunler" },
        { name: "Ongrid İnverterler", href: "/urunler" },
        { name: "Hibrit İnverterler", href: "/urunler" },
        { name: "Modifiye İnverterler", href: "/urunler" },
        { name: "Sürücüler", href: "/urunler" },
        { name: "Konstrüksiyon", href: "/urunler" },
        { name: "Diğer Komponentler", href: "/urunler" },
      ]
    },
    { 
      name: "Aküler", 
      href: "/urunler?kategori=aku", 
      hasDropdown: true,
      subItems: [
        { name: "Lithium Bataryalar", href: "/urunler" },
        { name: "Jel Aküler", href: "/urunler" },
        { name: "Elektrikli Bisiklet Aküleri", href: "/urunler" },
        { name: "Engelli Araç Aküleri", href: "/urunler" },
        { name: "Kuru Tip Aküler", href: "/urunler" },
        { name: "Motosiklet Aküleri", href: "/urunler" },
      ]
    },
    { 
      name: "Güç İstasyonları", 
      href: "/urunler?kategori=guc-istasyonlari", 
      hasDropdown: true,
      subItems: [
        { name: "Power Station", href: "/urunler" },
      ]
    },
    { name: "Aydınlatma", href: "/urunler?kategori=aydinlatma", hasDropdown: false },
    { name: "Blog", href: "/blog", hasDropdown: false },
    { name: "Bayilik Başvurusu", href: "/bayilik-basvurusu", hasDropdown: false },
    { name: "Hakkımızda", href: "/hakkimizda", hasDropdown: false },
    { name: "İletişim", href: "/iletisim", hasDropdown: false },
  ];

  return (
    <header className="bg-white border-b border-gray-100 flex flex-col relative z-50">
      {/* Top Header Row */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 flex items-center justify-between gap-4 lg:gap-8">
        
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-gray-700 hover:text-[#1E40AF]"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Logo */}
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 shrink-0 transition-all duration-300 ease-out hover:scale-110 hover:-translate-y-1 cursor-pointer"
        >
          <Sun className="h-8 w-8 sm:h-10 sm:w-10 text-[#F97316]" />
          <div className="flex flex-col">
            <span className="font-extrabold text-2xl sm:text-3xl tracking-tight text-[#1E40AF] leading-none">
              ENERJİ
            </span>
            <span className="font-bold text-lg sm:text-xl tracking-tight text-[#F97316] leading-none">
              BAKKALIM
            </span>
          </div>
        </Link>

        {/* Center Search Bar - Hidden on small mobile, visible from sm and up */}
        <div className="hidden sm:flex flex-1 max-w-2xl mx-auto items-center relative px-4 lg:px-8">
          <form onSubmit={handleSearch} className="relative w-full">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ürün, kategori veya marka ara..."
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 pl-5 pr-12 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]/50 text-gray-700 transition-all shadow-sm"
            />
            <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#F97316] p-1 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </form>
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-2 sm:gap-6 shrink-0">
          <Link href="/favoriler" className="flex flex-col items-center gap-1 text-gray-600 hover:text-[#1E40AF] transition-colors relative group">
            <div className="relative">
              <Heart className="w-6 h-6 sm:w-7 sm:h-7" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center border border-white">
                  {favoritesCount}
                </span>
              )}
            </div>
            <span className="text-xs font-medium hidden md:block">Favoriler</span>
          </Link>
          
          <Link href="/uyelik" className="hidden md:flex flex-col items-center gap-1 text-gray-600 hover:text-[#1E40AF] transition-colors">
            <User className="w-6 h-6" />
            <span className="text-xs font-medium">Giriş / Bayi</span>
          </Link>

          <Link href="/sepet" className="flex flex-col items-center gap-1 text-gray-600 hover:text-[#1E40AF] transition-colors relative group">
            <div className="relative">
              <ShoppingCart className="w-6 h-6 sm:w-7 sm:h-7" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-2 bg-[#F97316] text-white text-[11px] font-bold rounded-full w-5 h-5 flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </div>
            <span className="text-xs font-medium hidden md:block">Sepetim</span>
          </Link>
        </div>
      </div>

      {/* Mobile Search Bar - Visible only on mobile */}
      <div className="sm:hidden px-4 pb-4 w-full">
        <form onSubmit={handleSearch} className="relative w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ürün, kategori veya marka ara..."
            className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-4 pr-10 focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#F97316]/30 focus:border-[#F97316]/50 text-sm text-gray-700 shadow-sm"
          />
          <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#F97316] p-1 transition-colors">
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Bottom Category Menu (Desktop) */}
      <div className="hidden lg:block w-full border-t border-gray-200 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 xl:gap-4 h-14">
            {categories.map((category) => {
              if (category.hasDropdown && category.subItems) {
                return (
                  <div key={category.name} className="relative h-full flex items-center group">
                    <Link
                      href={category.href}
                      className="flex items-center gap-1 text-sm font-semibold text-[#0F172A] group-hover:text-[#F97316] transition-colors py-2 px-2 xl:px-3 whitespace-nowrap h-full"
                    >
                      {category.name}
                      <ChevronDown className="w-4 h-4 text-gray-400 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>
                    
                    {/* Individual Dropdown */}
                    <div className="absolute top-full left-0 bg-white border border-gray-100 shadow-lg py-2 min-w-[240px] opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 z-50 rounded-b-md">
                      <div className="flex flex-col">
                        {category.subItems.map((item, idx) => (
                          <Link
                            key={idx}
                            href={item.href}
                            className="text-sm text-gray-700 hover:text-[#1E40AF] hover:bg-blue-50/50 py-2.5 px-4 transition-colors whitespace-nowrap"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <Link
                  key={category.name}
                  href={category.href}
                  className="flex items-center gap-1 text-sm font-semibold text-[#0F172A] hover:text-[#F97316] transition-colors py-2 px-2 xl:px-3 whitespace-nowrap"
                >
                  {category.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 max-h-[80vh] overflow-y-auto">
          <nav className="flex flex-col p-4 gap-2">
            {categories.map((category) => (
              <div key={category.name} className="flex flex-col">
                <Link
                  href={category.href}
                  className="flex items-center justify-between py-3 px-2 border-b border-gray-50 text-base font-medium text-[#0F172A] hover:text-[#F97316]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {category.name}
                  {category.hasDropdown && <ChevronDown className="w-5 h-5 text-gray-400" />}
                </Link>
                {/* Notice: SubItems aren't expanded here for mobile to keep the scope of this fix specifically to desktop dropdowns as requested, though it could be added if needed */}
              </div>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-4">
               <Link href="/favoriler" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 justify-center py-3 border rounded-lg hover:bg-gray-50">
                 <Heart className="w-5 h-5" /> Favoriler
               </Link>
               <Link href="/uyelik" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 justify-center py-3 border rounded-lg hover:bg-gray-50">
                 <User className="w-5 h-5" /> Giriş
               </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
