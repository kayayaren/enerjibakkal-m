"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: number;
  image: string;
  title: React.ReactNode;
  description: string;
  primaryButton: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
}

const slides: Slide[] = [
  {
    id: 1,
    image: "/images/categories/solar-panels.png",
    title: (
      <>
        GÜNEŞTEN <span className="text-[#F97316]">ELEKTRİĞE</span>
      </>
    ),
    description: "Enerji Bakkalım ile doğanın gücünü evinizde, iş yerinizde ve tarlanızda hissedin. En verimli güneş panelleri, invertörler ve enerji depolama çözümleri tek adreste.",
    primaryButton: { text: "Ürünleri İncele", href: "/urunler" },
    secondaryButton: { text: "Kampanyalar", href: "/kampanyalar" }
  },
  {
    id: 2,
    image: "/images/categories/inverters.png",
    title: (
      <>
        KESİNTİSİZ <span className="text-[#F97316]">ENERJİ</span>
      </>
    ),
    description: "Yeni nesil hibrit invertörler ve uzun ömürlü lityum akülerle enerjiniz hiç kesilmesin. Hem şebekeye bağlı hem de bağımsız çalışabilen akıllı çözümler.",
    primaryButton: { text: "Akü ve İnvertörler", href: "/urunler" },
  },
  {
    id: 3,
    image: "/images/categories/packages.png",
    title: (
      <>
        BAĞ VE <span className="text-[#F97316]">TARLA</span> PAKETLERİ
      </>
    ),
    description: "Şebekenin olmadığı yerlerde aydınlatma, sulama ve ev gereksinimleri için en uygun tam set hazır güneş enerjisi paketleri.",
    primaryButton: { text: "Paketleri İncele", href: "/urunler?kategori=hazir-paketler" },
    secondaryButton: { text: "İletişim", href: "/iletisim" }
  }
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);

  return (
    <section className="relative w-full h-[500px] lg:h-[600px] bg-gray-900 overflow-hidden group">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={slide.image}
              alt="Slide background"
              fill
              priority={index === 0}
              className="object-cover"
            />
            {/* Dark Overlay for readability */}
            <div className="absolute inset-0 bg-black/60" />
          </div>

          {/* Content */}
          <div className="relative z-20 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center text-center lg:text-left">
            <div className="lg:w-2/3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 drop-shadow-md">
                {slide.title}
              </h1>
              <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl mx-auto lg:mx-0 drop-shadow">
                {slide.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href={slide.primaryButton.href}
                  className="bg-[#F97316] hover:bg-[#ea580c] text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors inline-flex items-center justify-center gap-2"
                >
                  {slide.primaryButton.text} <ArrowRight className="w-5 h-5" />
                </Link>
                {slide.secondaryButton && (
                  <Link
                    href={slide.secondaryButton.href}
                    className="bg-white text-[#1E40AF] hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-colors inline-flex items-center justify-center"
                  >
                    {slide.secondaryButton.text}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
        aria-label="Önceki"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
        aria-label="Sonraki"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-0 right-0 z-30 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-[#F97316] w-8" : "bg-white/50 hover:bg-white"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
