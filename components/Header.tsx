"use client";

import Link from "next/link";
import { useLang } from "@/app/context/LanguageContext";

const menuContent = {
  vi: [
    { label: "Giới thiệu", href: "/about" },
    { label: "Chương trình", href: "/programmes" },
    { label: "Hoạt động", href: "/activities" },
    { label: "Liên hệ", href: "/contact" },
  ],
  de: [
    { label: "Über uns", href: "/about" },
    { label: "Programme", href: "/programmes" },
    { label: "Aktivitäten", href: "/activities" },
    { label: "Kontakt", href: "/contact" },
  ],
};

export default function Header() {
  const { lang, setLang } = useLang();
  const menu = menuContent[lang];

  return (
    <header className="bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
       <Link href="/" className="flex items-center">
  <div className="flex items-center font-serif text-white">
    {/* AE */}
    <span className="text-4xl md:text-5xl font-bold leading-none">
      AE
    </span>

    
    {/* SCHOOL vertical */}
    <span
    className="text-[9.5px] tracking-[0.001 em] underline decoration-white/50 underline-offset-1 self-center translate-y-[3px]"
      style={{
        writingMode: "vertical-rl",
        transform: "rotate(360deg)",
      }}
    >
      SCHOOL
    </span>
  </div>
</Link>


        {/* Menu */}
        <nav className="hidden md:flex gap-8">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/80 hover:text-white transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Language flags */}
        <div className="flex items-center gap-3">
          {/* Vietnam */}
          <button
            onClick={() => setLang("vi")}
            title="Tiếng Việt"
            className={`w-6 h-4 rounded-sm overflow-hidden transition
              ${
                lang === "vi"
                  ? "ring-2 ring-white"
                  : "opacity-70 hover:opacity-100"
              }
            `}
          >
            <svg viewBox="0 0 30 20" width="100%" height="100%">
              <rect width="30" height="20" fill="#DA251D" />
              <polygon
                points="15,4 17,9 22,9 18,12 20,17 15,14 10,17 12,12 8,9 13,9"
                fill="#FFEB3B"
              />
            </svg>
          </button>

          {/* Germany */}
          <button
            onClick={() => setLang("de")}
            title="Deutsch"
            className={`w-6 h-4 rounded-sm overflow-hidden transition
              ${
                lang === "de"
                  ? "ring-2 ring-white"
                  : "opacity-70 hover:opacity-100"
              }
            `}
          >
            <svg viewBox="0 0 30 20" width="100%" height="100%">
              <rect width="30" height="6.66" y="0" fill="#000000" />
              <rect width="30" height="6.66" y="6.66" fill="#DD0000" />
              <rect width="30" height="6.66" y="13.33" fill="#FFCE00" />
            </svg>
          </button>
        </div>
      </div>
      
    </header>
    
  );
}