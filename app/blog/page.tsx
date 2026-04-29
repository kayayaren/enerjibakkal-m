import { Calendar, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const BLOG_POSTS = [
  {
    id: 1,
    category: "LITHIUM",
    date: "20 Şubat 2026",
    readTime: "5 dk okuma",
    title: "Güneş Enerji Santralleri İçin Neden Lityum Batarya Tercih Edilmeli?",
    description: "Güneş enerjisi yatırımları her geçen gün artıyor. Ancak paneller tek başına yeterli değil; üretilen enerjiyi verimli bir şekilde depolayacak doğru batarya teknolojisini seçmek sistem performansı için önemlidir.",
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 2,
    category: "SOLAR",
    date: "15 Şubat 2026",
    readTime: "4 dk okuma",
    title: "Ev Tipi Güneş Enerjisi Kurulumunda Nelere Dikkat Edilmeli?",
    description: "Kendi enerjinizi üretmek uzun vadede harika bir yatırım. Ancak çatı tipi güneş enerjisi sistemi kurarken doğru panel, invertör seçimi ve yasal süreçler hakkında bilmeniz gereken kritik noktalar var.",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=1000",
  },
  {
    id: 3,
    category: "ENERJİ",
    date: "10 Şubat 2026",
    readTime: "6 dk okuma",
    title: "2026 Yılında Güneş Enerjisi Teknolojilerindeki Yenilikler",
    description: "Teknoloji hızla gelişiyor. Daha yüksek verimliliğe sahip hücreler, akıllı invertörler ve yapay zeka destekli enerji yönetim sistemleri sayesinde solar enerji sistemleri hiç olmadığı kadar akıllı ve verimli.",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&q=80&w=1000",
  }
];

export default function BlogPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO / ÜST BANNER */}
      <section className="relative w-full py-6 sm:py-10 bg-gradient-to-r from-gray-900 via-blue-900 to-black flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="relative z-10 text-center flex flex-col items-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#F97316] tracking-tight mb-3">
            Blog
          </h1>
          <div className="w-16 h-1 bg-[#F97316] rounded-full"></div>
        </div>
      </section>

      {/* 2. BLOG LIST */}
      <section className="flex-1 py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {BLOG_POSTS.map((post) => (
            <article 
              key={post.id} 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col md:flex-row transition-all hover:shadow-lg group"
            >
              {/* Sol Taraf: Görsel */}
              <div className="w-full md:w-5/12 lg:w-1/2 relative min-h-[250px] md:min-h-full shrink-0 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#FACC15] text-[#0F172A] px-4 py-1.5 rounded-full font-bold text-xs tracking-wider z-10">
                  {post.category}
                </div>
              </div>

              {/* Sağ Taraf: İçerik */}
              <div className="p-6 sm:p-8 md:p-10 flex flex-col justify-center flex-1">
                <div className="flex items-center gap-4 text-sm font-medium text-[#F97316] mb-4">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-tight mb-4 group-hover:text-[#1E40AF] transition-colors">
                  <Link href={`/blog/${post.id}`} className="focus:outline-none">
                    {post.title}
                  </Link>
                </h2>

                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-8 line-clamp-3">
                  {post.description}
                </p>

                <div className="mt-auto">
                  <Link 
                    href={`/blog/${post.id}`}
                    className="inline-flex items-center gap-2 bg-[#0F172A] hover:bg-[#F97316] text-white px-6 py-3 rounded-xl font-bold transition-all shadow-md hover:shadow-lg group/btn w-fit"
                  >
                    Devamını Oku
                    <ArrowRight className="w-5 h-5 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
