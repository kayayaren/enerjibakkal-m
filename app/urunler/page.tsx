import { CATEGORIES, PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { kategori, alt, q } = await searchParams;
  const selectedCategory = typeof kategori === "string" ? kategori : null;
  const currentAlt = typeof alt === "string" ? alt : null;
  const searchQuery = typeof q === "string" ? q : null;

  let filteredProducts = PRODUCTS;

  if (searchQuery) {
    const qLower = searchQuery.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(qLower) || 
      p.description.toLowerCase().includes(qLower) ||
      p.categoryId.toLowerCase().includes(qLower) ||
      (p.features["Marka"] && p.features["Marka"].toLowerCase().includes(qLower))
    );
  }

  if (selectedCategory) {
    if (selectedCategory === "komponentler") {
      const kompIds = ["invertorler", "sarj-kontrol-cihazlari", "konnektor", "kablo", "montaj"];
      filteredProducts = filteredProducts.filter((p) => kompIds.includes(p.categoryId));
    } else {
      filteredProducts = filteredProducts.filter((p) => p.categoryId === selectedCategory);
    }
  }

  // Alt kategori (subcategory) string matching fallback
  if (currentAlt) {
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(currentAlt.toLowerCase()) || 
      p.description.toLowerCase().includes(currentAlt.toLowerCase()) ||
      p.categoryId === currentAlt // sometimes currentAlt maps to a categoryId directly
    );
  }

  const sidebarMenus: Record<string, { title: string, items: { name: string, href: string, altKey?: string }[] }> = {
    "hazir-paketler": {
      title: "SOLAR PAKETLER",
      items: [
        { name: "Offgrid Paketler (Akülü Sistemler)", href: "/urunler?kategori=hazir-paketler&alt=offgrid", altKey: "offgrid" },
        { name: "Ongrid Paketler", href: "/urunler?kategori=hazir-paketler&alt=ongrid", altKey: "ongrid" },
        { name: "Tarımsal Sulama Paketleri", href: "/urunler?kategori=hazir-paketler&alt=tarimsal", altKey: "tarimsal" },
        { name: "Hibrit Paketler", href: "/urunler?kategori=hazir-paketler&alt=hibrit", altKey: "hibrit" },
        { name: "Karavan Paketler", href: "/urunler?kategori=hazir-paketler&alt=karavan", altKey: "karavan" },
      ]
    },
    "komponentler": {
      title: "SOLAR KOMPONENTLER",
      items: [
        { name: "Offgrid İnverterler", href: "/urunler?kategori=komponentler&alt=offgrid", altKey: "offgrid" },
        { name: "Ongrid İnverterler", href: "/urunler?kategori=komponentler&alt=ongrid", altKey: "ongrid" },
        { name: "Hibrit İnverterler", href: "/urunler?kategori=komponentler&alt=hibrit", altKey: "hibrit" },
        { name: "Modifiye İnverterler", href: "/urunler?kategori=komponentler&alt=modifiye", altKey: "modifiye" },
        { name: "Sürücüler", href: "/urunler?kategori=komponentler&alt=suruculer", altKey: "suruculer" },
        { name: "Konstrüksiyon", href: "/urunler?kategori=komponentler&alt=konstruksiyon", altKey: "konstruksiyon" },
        { name: "Diğer Komponentler", href: "/urunler?kategori=komponentler&alt=diger", altKey: "diger" },
      ]
    },
    "aku": {
      title: "AKÜLER",
      items: [
        { name: "Lithium Bataryalar", href: "/urunler?kategori=aku&alt=lithium", altKey: "lithium" },
        { name: "Jel Aküler", href: "/urunler?kategori=aku&alt=jel", altKey: "jel" },
        { name: "Elektrikli Bisiklet Aküleri", href: "/urunler?kategori=aku&alt=ebisiklet", altKey: "ebisiklet" },
        { name: "Engelli Araç Aküleri", href: "/urunler?kategori=aku&alt=engelli", altKey: "engelli" },
        { name: "Kuru Tip Aküler", href: "/urunler?kategori=aku&alt=kuru", altKey: "kuru" },
        { name: "Motosiklet Aküleri", href: "/urunler?kategori=aku&alt=motosiklet", altKey: "motosiklet" },
      ]
    },
    "guc-istasyonlari": {
      title: "GÜÇ İSTASYONLARI",
      items: [
        { name: "Power Station", href: "/urunler?kategori=guc-istasyonlari&alt=powerstation", altKey: "powerstation" },
      ]
    }
  };

  let currentMenu;

  if (selectedCategory && sidebarMenus[selectedCategory]) {
    currentMenu = sidebarMenus[selectedCategory];
  } else if (selectedCategory) {
    // Dynamic fallback for any other category (e.g. aydinlatma)
    const catName = CATEGORIES.find(c => c.id === selectedCategory)?.name || selectedCategory.toUpperCase();
    currentMenu = {
      title: catName.toUpperCase(),
      items: [
        { name: `Tüm ${catName} Ürünleri`, href: `/urunler?kategori=${selectedCategory}`, altKey: selectedCategory }
      ]
    };
  } else {
    // Default when visiting /urunler directly
    currentMenu = {
      title: "TÜM ÜRÜNLER",
      items: CATEGORIES.map((c) => ({
        name: c.name,
        href: `/urunler?kategori=${c.id}`,
        altKey: c.id
      }))
    };
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 shrink-0">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 sticky top-24">
            <h2 className="font-extrabold text-xl mb-4 text-[#0F172A] border-b-2 border-[#1E40AF]/20 pb-3">
              {currentMenu.title}
            </h2>
            <ul className="space-y-1">
              {currentMenu.items.map((item, idx) => {
                const isActive = currentAlt === item.altKey || (!currentAlt && selectedCategory === item.altKey);
                return (
                  <li key={idx}>
                    <Link
                      href={item.href}
                      className={`block py-2.5 px-3 rounded-lg transition-colors text-sm font-medium ${
                        isActive 
                          ? "bg-[#1E40AF] text-white shadow-md" 
                          : "text-gray-600 hover:text-[#F97316] hover:bg-orange-50"
                      }`}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-8 text-[#0F172A]">
            {searchQuery 
              ? `Arama Sonuçları: "${searchQuery}"`
              : selectedCategory === "komponentler" 
              ? "Solar Komponentler" 
              : selectedCategory === "guc-istasyonlari"
              ? "Güç İstasyonları"
              : selectedCategory 
              ? CATEGORIES.find((c) => c.id === selectedCategory)?.name || "Ürünler"
              : "Tüm Ürünler"}
            {!searchQuery && currentAlt && <span className="text-xl font-medium text-gray-500 ml-2">/ {currentMenu?.items?.find(i => i.altKey === currentAlt)?.name || currentAlt}</span>}
            <span className="text-sm font-normal text-gray-500 ml-3">({filteredProducts.length} Ürün)</span>
          </h1>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 text-center rounded-xl border border-gray-100 shadow-sm">
              <p className="text-gray-500 text-lg">Bu kategoride henüz ürün bulunmamaktadır.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
