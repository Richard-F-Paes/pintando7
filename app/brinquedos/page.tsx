"use client";

import { useState } from "react";
import { ToyCard } from "../components/ToyCard";
import { toys } from "../lib/toys";
import Link from "next/link";
import { ChevronDown, Filter, Zap, MessageCircle, HelpCircle } from "lucide-react";

export default function Brinquedos() {
    const [activeCategory, setActiveCategory] = useState("Destaques");

    const categories = [
        { name: "Destaques", icon: Zap, active: true },
        { name: "Infláveis", icon: null, active: false },
        { name: "Cama Elástica", icon: null, active: false },
        { name: "Piscina de Bolinhas", icon: null, active: false },
        { name: "Jogos e Mesas", icon: null, active: false },
        { name: "Espaço Baby", icon: null, active: false },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pt-24 md:pt-32 pb-20 relative overflow-x-hidden">

            {/* Background Decorative Stickers (Fixed/Absolute) - Optimized for Mobile */}
            <div className="absolute top-40 left-[-1rem] md:left-[-2rem] text-6xl md:text-8xl opacity-5 rotate-12 pointer-events-none select-none">🎈</div>
            <div className="absolute top-96 right-[-1rem] md:right-[-2rem] text-7xl md:text-9xl opacity-5 -rotate-12 pointer-events-none select-none">🎨</div>
            <div className="absolute bottom-40 left-4 md:left-10 text-6xl md:text-8xl opacity-5 rotate-45 pointer-events-none select-none">🎲</div>
            <div className="absolute top-1/2 right-4 md:right-10 text-4xl md:text-6xl opacity-5 -rotate-6 pointer-events-none select-none">🧸</div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Mobile Category Menu (Horizontal Scroll) */}
                <div className="md:hidden flex overflow-x-auto gap-3 pb-6 -mx-4 px-4 no-scrollbar mb-4">
                    {categories.map((cat) => (
                        <button
                            key={cat.name}
                            onClick={() => setActiveCategory(cat.name)}
                            className={`whitespace-nowrap flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm transition-all shadow-sm ${activeCategory === cat.name
                                ? "bg-[#7569DE] text-white shadow-purple-200"
                                : "bg-white text-gray-500 border border-gray-100"
                                }`}
                        >
                            {cat.name}
                            {cat.icon && <cat.icon size={14} fill="currentColor" />}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8 md:gap-12">

                    {/* Sidebar Navigation (Desktop) */}
                    <aside className="hidden md:block space-y-6 sticky top-32 h-fit">

                        {/* Home Link */}
                        <div className="bg-white rounded-3xl p-2 shadow-sm border border-gray-100">
                            <Link href="/" className="flex items-center justify-between px-6 py-4 rounded-2xl hover:bg-gray-50 text-gray-700 font-bold transition-colors">
                                Início <span>🏠</span>
                            </Link>
                        </div>

                        {/* Categories */}
                        <div className="space-y-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat.name}
                                    onClick={() => setActiveCategory(cat.name)}
                                    className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl font-bold transition-all ${activeCategory === cat.name
                                        ? "bg-[#7569DE] text-white shadow-lg shadow-purple-200 translate-x-2"
                                        : "bg-white text-gray-500 hover:bg-white hover:text-brand-purple hover:shadow-md border border-transparent hover:border-gray-100"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        {cat.name}
                                        {cat.icon && <cat.icon size={18} fill="currentColor" />}
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Help Widget */}
                        <div className="bg-[#FFEDD5] rounded-3xl p-6 mt-8 relative overflow-hidden group">
                            <div className="absolute -top-4 -right-4 text-6xl opacity-20 group-hover:scale-110 transition-transform">🤔</div>
                            <h3 className="text-brand-orange-red font-black text-xl mb-2">Dúvidas?</h3>
                            <p className="text-sm text-gray-700 font-medium mb-4">
                                Não sabe qual brinquedo escolher para a idade das crianças?
                            </p>
                            <Link
                                href="https://wa.me/55999999999"
                                className="flex items-center gap-2 text-sm font-bold text-white bg-brand-orange-red px-4 py-3 rounded-xl hover:bg-brand-red transition-colors shadow-md"
                            >
                                <MessageCircle size={18} /> Falar no WhatsApp
                            </Link>
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="space-y-10">

                        {/* Promo Banner */}
                        <div className="relative w-full h-[280px] md:h-80 bg-[#FF9DE2] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-xl flex items-center justify-center group">
                            {/* Background Patterns for "Sticker" look */}
                            <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10"></div>

                            {/* Floating Elements */}
                            <div className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-full blur-xl animate-pulse"></div>
                            <div className="absolute bottom-10 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse delay-700"></div>



                            {/* Decorative Sticker-like elements */}

                        </div>

                        {/* Content Header & Filters */}
                        <div>
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-6 gap-2">
                                <h1 className="text-3xl md:text-4xl font-black text-gray-900 uppercase tracking-tight">{activeCategory.toUpperCase()}</h1>
                                <span className="text-gray-400 font-bold text-sm sm:text-base">{toys.length + 3} resultados</span>
                            </div>

                            {/* Filters Row */}
                            <div className="flex overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap gap-3 md:gap-4 items-center no-scrollbar">
                                <button className="whitespace-nowrap flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-white border border-gray-200 rounded-2xl font-bold text-sm md:text-base text-gray-600 hover:border-brand-purple hover:text-brand-purple transition-colors shadow-sm active:scale-95">
                                    <Filter size={16} className="md:w-[18px]" /> Filtrar
                                </button>

                                <button className="whitespace-nowrap flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-white border border-gray-200 rounded-2xl font-bold text-sm md:text-base text-gray-600 hover:border-brand-purple hover:text-brand-purple transition-colors shadow-sm active:scale-95">
                                    Preço <ChevronDown size={16} className="md:w-[18px]" />
                                </button>

                                <button className="whitespace-nowrap flex items-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-white border border-gray-200 rounded-2xl font-bold text-sm md:text-base text-gray-600 hover:border-brand-purple hover:text-brand-purple transition-colors shadow-sm active:scale-95">
                                    Tamanho <ChevronDown size={16} className="md:w-[18px]" />
                                </button>
                            </div>
                        </div>

                        {/* Product Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {toys.map((toy) => (
                                <ToyCard key={toy.id} {...toy} />
                            ))}
                            {/* Duplicating toys to fill the grid for demo purposes */}
                            {toys.map((toy) => (
                                <ToyCard key={`${toy.id}-duplicate`} {...toy} />
                            ))}
                        </div>

                        {/* Bottom Banner */}
                        <div className="bg-[#9ECB45] rounded-[2.5rem] p-10 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-inner shadow-[#8AB83A]">
                            <div className="relative z-10 max-w-lg">
                                <h3 className="text-3xl font-black text-white mb-2">Não achou o que procurava?</h3>
                                <p className="text-white/90 font-bold text-lg">Temos brinquedos personalizados sob encomenda para grandes eventos!</p>
                            </div>
                            <Link href="/contato" className="relative z-10 bg-white text-[#9ECB45] px-8 py-4 rounded-full font-black hover:scale-105 transition-transform shadow-xl">
                                Fale com Consultor
                            </Link>

                            {/* Decor */}
                            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"></div>
                            <div className="absolute top-0 right-0 w-full h-full bg-[url('/noise.png')] opacity-10 mix-blend-overlay"></div>
                        </div>

                    </main>
                </div>
            </div>
        </div>
    );
}
