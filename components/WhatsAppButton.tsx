"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppButton({ phoneNumber }: { phoneNumber: string }) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Merhaba,%20Enerji%20Bakkal%C4%B1m%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center justify-center group">
      {/* Light wave pulse effect */}
      <div className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></div>
      
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform duration-300 flex items-center justify-center"
        aria-label="WhatsApp Hattı"
      >
        {/* Actual WhatsApp SVG Logo */}
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
          <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.12.553 4.184 1.6 6.012L.416 23.584l5.688-1.492C7.907 23.14 9.944 23.69 12.03 23.69c6.645 0 12.03-5.385 12.03-12.03S18.676 0 12.031 0zm0 21.69c-1.802 0-3.565-.483-5.115-1.402l-.367-.217-3.8.995 1.014-3.702-.238-.38C2.564 15.352 2 13.722 2 12.03 2 6.5 6.5 2 12.03 2s10.03 4.5 10.03 10.03-4.501 10.031-10.03 10.031zm5.513-7.53c-.302-.152-1.789-.884-2.065-.986-.277-.101-.479-.152-.68.152-.202.304-.78 1.013-.956 1.216-.176.202-.352.228-.654.076-.302-.152-1.277-.47-2.433-1.503-.9-.805-1.506-1.798-1.682-2.102-.176-.304-.019-.469.132-.62.136-.136.302-.354.453-.532.151-.177.202-.304.302-.506.101-.202.05-.38-.025-.532-.075-.152-.68-1.643-.931-2.251-.246-.595-.495-.515-.68-.524-.176-.008-.378-.008-.58-.008-.202 0-.529.076-.806.38-.277.304-1.057 1.037-1.057 2.531s1.083 2.937 1.234 3.139c.152.202 2.142 3.265 5.187 4.577 1.942.837 2.664.912 3.565.836.9-.076 2.919-1.19 3.321-2.342.403-1.152.403-2.142.277-2.342-.126-.202-.453-.304-.755-.456z"/>
        </svg>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-4 bg-white text-gray-800 text-sm py-2 px-4 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-bold border border-gray-100 pointer-events-none">
          WhatsApp Hattı
        </span>
      </a>
    </div>
  );
}
