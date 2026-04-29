export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  features: { [key: string]: string };
  isFeatured?: boolean;
}

export const CATEGORIES: Category[] = [
  { id: "gunes-panelleri", name: "Güneş Panelleri", image: "/images/categories/solar-panels.png" },
  { id: "invertorler", name: "İnvertörler", image: "/images/categories/inverters.png" },
  { id: "sarj-kontrol-cihazlari", name: "Şarj Kontrol Cihazları", image: "/images/categories/charge-controllers.png" },
  { id: "aku", name: "Solar Sistem Aküleri", image: "/images/categories/batteries.png" },
  { id: "konnektor", name: "Konnektör ve Sigortalar", image: "/images/categories/connectors.png" },
  { id: "kablo", name: "Solar Kablolar", image: "/images/categories/cables.png" },
  { id: "montaj", name: "Montaj Ekipmanları", image: "/images/categories/mounting.png" },
  { id: "hazir-paketler", name: "Hazır Paketler", image: "/images/categories/packages.png" },
  { id: "guc-istasyonlari", name: "Güç İstasyonları", image: "/images/categories/batteries.png" },
  { id: "aydinlatma", name: "Güneş Enerjili Aydınlatma", image: "/images/categories/packages.png" },
];

export const PRODUCTS: Product[] = [
  // Güneş Panelleri
  {
    id: "panel-1",
    categoryId: "gunes-panelleri",
    name: "545W Monokristal Half-Cut Güneş Paneli",
    description: "Yüksek verimli, düşük ışınımda bile üstün performans gösteren monokristal güneş paneli.",
    price: 3450,
    oldPrice: 3800,
    image: "/images/categories/solar-panels.png",
    features: { "Güç": "545W", "Hücre Tipi": "Monokristal", "Garanti": "12 Yıl" },
    isFeatured: true,
  },
  {
    id: "panel-2",
    categoryId: "gunes-panelleri",
    name: "410W Monokristal Güneş Paneli",
    description: "Dar alanlar için yüksek verimli çözüm.",
    price: 2850,
    image: "/images/categories/solar-panels.png",
    features: { "Güç": "410W", "Hücre Tipi": "Monokristal", "Garanti": "10 Yıl" },
  },
  // İnvertörler
  {
    id: "inv-1",
    categoryId: "invertorler",
    name: "5kW Akıllı Tam Sinüs İnvertör",
    description: "Şebeke bağlantılı veya bağlantısız çalışabilen hibrit invertör.",
    price: 12500,
    oldPrice: 14000,
    image: "/images/categories/inverters.png",
    features: { "Güç": "5000W", "Tip": "Tam Sinüs / Hibrit", "Voltaj": "48V" },
    isFeatured: true,
  },
  // Aküler
  {
    id: "aku-1",
    categoryId: "aku",
    name: "100Ah 12V Jel Akü",
    description: "Derin deşarj özellikli, uzun ömürlü solar jel akü.",
    price: 4500,
    image: "/images/categories/batteries.png",
    features: { "Kapasite": "100Ah", "Voltaj": "12V", "Tip": "Jel Akü" },
    isFeatured: true,
  },
  // Hazır Paketler
  {
    id: "paket-1",
    categoryId: "hazir-paketler",
    name: "Bağ Evi Güneş Enerjisi Paketi (3kW)",
    description: "Aydınlatma, TV ve mini buzdolabı için ideal tam set.",
    price: 35000,
    oldPrice: 38000,
    image: "/images/categories/packages.png",
    features: { "Sistem Gücü": "3kW", "Kapsam": "Panel, İnvertör, Akü, Kablo", "Kullanım Yeri": "Bağ Evi, Karavan" },
    isFeatured: true,
  },
  {
    id: "aydinlatma-1",
    categoryId: "aydinlatma",
    name: "Solar Sokak Lambası 100W",
    description: "Güneş enerjisi ile çalışan, sensörlü ve yüksek lümenli sokak lambası.",
    price: 1850,
    oldPrice: 2200,
    image: "/images/categories/packages.png",
    features: { "Güç": "100W", "IP Sınıfı": "IP65", "Sensör": "Hareket Sensörü", "Çalışma Süresi": "10-12 Saat" },
    isFeatured: true,
  },
  {
    id: "aydinlatma-2",
    categoryId: "aydinlatma",
    name: "Bahçe Tipi Solar Aydınlatma Seti",
    description: "Dekoratif ve uzun ömürlü, peyzaj alanları için güneş enerjili bahçe aydınlatması.",
    price: 850,
    oldPrice: 1100,
    image: "/images/categories/solar-panels.png",
    features: { "Güç": "15W", "IP Sınıfı": "IP65", "Malzeme": "Paslanmaz Çelik" },
  }
];

// Add 45 more dummy products programmatically for demonstration
for (let i = 5; i < 50; i++) {
  const randomCategory = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  const isFeatured = Math.random() > 0.8;
  PRODUCTS.push({
    id: `prod-dummy-${i}`,
    categoryId: randomCategory.id,
    name: `${randomCategory.name} Pro Model ${i}`,
    description: `Endüstriyel standartlarda yüksek kaliteli ${randomCategory.name.toLowerCase()} çözümü.`,
    price: Math.floor(Math.random() * 10000) + 500,
    oldPrice: Math.random() > 0.5 ? Math.floor(Math.random() * 12000) + 1500 : undefined,
    image: randomCategory.image,
    features: { "Marka": "Enerji Bakkalım", "Garanti": "5 Yıl", "Durum": "Sıfır" },
    isFeatured,
  });
}
