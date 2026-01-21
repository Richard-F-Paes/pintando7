"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Navigation Links
  const navLinks = [
    { name: "Início", href: "/" },
    { name: "Brinquedos", href: "/brinquedos" },
    { name: "Sobre", href: "/sobre" },
    { name: "Contato", href: "/contato" },
  ];

  const getLinkClass = (path: string) => {
    const isActive = pathname === path;
    const baseClass = "text-sm font-bold transition-all duration-300 relative px-2 py-1";

    if (isActive) {
      return `${baseClass} text-gray-900 after:content-[''] after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-[#FE6845] after:rounded-full`;
    }
    return `${baseClass} text-gray-500 hover:text-[#FE6845]`;
  };

  return (
    <>
      {/* Navbar Container - Floating Pill */}
      <nav className="fixed top-4 md:top-6 left-0 right-0 z-50 px-3 md:px-0 flex justify-center w-full pointer-events-none">
        <div className="w-full max-w-6xl pointer-events-auto">
          <div className="bg-white/95 md:bg-white/90 backdrop-blur-xl rounded-full shadow-[0_4px_20px_rgb(0,0,0,0.04)] border border-white/50 px-5 sm:px-8 h-[64px] md:h-[72px] flex items-center justify-between transition-all duration-300">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl filter drop-shadow-sm group-hover:rotate-12 transition-transform">🎨</span>
              <span className="text-lg font-black text-gray-800 tracking-tight">Pintando 7</span>
            </Link>

            {/* Desktop Menu - Centered */}
            <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-8">
                {navLinks.map((link) => (
                  <Link key={link.name} href={link.href} className={getLinkClass(link.href)}>
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right Area */}
            <div className="hidden md:flex items-center gap-6">
              <Link href="/login" className="text-sm font-bold text-gray-500 hover:text-[#FE6845] transition-colors">
                Entrar
              </Link>
              <Link
                href="/brinquedos"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#FE6845] text-white rounded-full text-sm font-bold hover:bg-[#e55030] transition-all shadow-md hover:shadow-lg active:scale-95"
              >
                Ver Brinquedos
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center ml-auto">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-700 focus:outline-none p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`md:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] transition-opacity duration-300 ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsOpen(false)} />

      {/* Mobile Menu Panel */}
      <div className={`md:hidden fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8 pl-2">
            <span className="text-xl font-black text-[#FE6845] flex items-center gap-2">
              🎨 Pintando 7
            </span>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="space-y-1 flex-1 overflow-y-auto">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-4 py-3.5 text-base font-bold rounded-2xl transition-all ${pathname === link.href
                  ? "bg-orange-50 text-[#FE6845]"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
              >
                {link.name}
                {pathname === link.href && <div className="w-1.5 h-1.5 rounded-full bg-[#FE6845]" />}
              </Link>
            ))}
          </div>

          <div className="mt-auto pt-6 border-t border-gray-100 space-y-4">
            <Link
              href="/brinquedos"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center px-6 py-4 bg-[#FE6845] text-white rounded-full font-bold text-base shadow-lg shadow-orange-200 active:scale-[0.98] transition-transform"
            >
              Começar Agora
            </Link>
            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-2 font-bold text-gray-400 hover:text-gray-600 transition-colors text-sm"
            >
              Já sou cliente
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
