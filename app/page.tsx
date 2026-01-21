"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Clock, Smile, ChevronRight, Play } from "lucide-react";
import { ToyCard } from "./components/ToyCard";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { motion } from "framer-motion";
import { toys } from "./lib/toys";
import { Blob1, Blob2, Blob3 } from "./components/Blobs";
import { Squiggle, Dots, Donut } from "./components/Patterns";
import { HowItWorks } from "./components/HowItWorks";
import { Stats } from "./components/Stats";
import { Gallery } from "./components/Gallery";
import { Sphere } from "./components/Sphere";
import { WaveSection } from "./components/WaveSection";

export default function Home() {
  const highlightedToys = toys.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#FDFBF9] font-sans">

      {/* 
        =============================================
        HERO SECTION (Immersive & Clean)
        =============================================
      */}
      <section className="relative min-h-[75vh] md:min-h-[85vh] flex items-center pt-28 md:pt-32 pb-32 md:pb-48 px-4 z-0">

        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/background.png"
            alt="Hero Background"
            fill
            className="object-cover object-top"
            priority
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative z-10">

          {/* Text Content */}
          <div className="text-white space-y-6 animate-in slide-in-from-bottom duration-1000 fade-in text-center md:text-left pt-10 md:pt-0">


            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
              A melhor festa <br />
              começa <span className="text-[#FFE4C4]">aqui.</span>
            </h1>

            <p className="text-lg md:text-2xl text-orange-50 font-medium max-w-lg leading-relaxed mx-auto md:mx-0">
              Transforme o dia das crianças com brinquedos incríveis e seguros.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <Link href="/brinquedos" className="px-8 py-4 text-lg font-bold text-[#FE6845] bg-white rounded-full transition-all hover:scale-105 hover:bg-gray-50 shadow-xl">
                Ver Catálogo
              </Link>
              <Link href="/contato" className="px-8 py-4 text-lg font-bold text-white border-2 border-white/30 rounded-full hover:bg-white/10 transition-all">
                Orçamento Rápido
              </Link>
            </div>
          </div>

          {/* Hero Image / Illustration */}
          <div className="relative h-[30vh] md:h-[50vh] hidden md:flex items-center justify-center">
            {/* Placeholder for Hero Image - To be replaced or stylized */}
            {/* Mantendo oculto em mobile muito pequeno se necessário, ou ajustando altura */}
          </div>

        </div>
      </section>

      {/* 
        =============================================
        CONTENT CARD (Overlapping Hero)
        =============================================
      */}
      <div className="relative z-20 -mt-16 md:-mt-32">
        <div className="max-w-[1400px] mx-auto bg-[#FDFBF9] rounded-t-[30px] md:rounded-t-[60px] p-2 md:p-4 shadow-2xl min-h-screen">

          {/* Inner Content Padding */}
          <div className="pt-16 pb-32 px-4 md:px-8">

            {/* Highlighted Toys Section */}
            <section className="mb-24">
              <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                  <div>
                    <span className="text-[#FE6845] font-bold text-sm uppercase tracking-wider mb-2 block">Destaques</span>
                    <h2 className="text-3xl md:text-4xl font-black text-gray-900">
                      Os Favoritos da Turma
                    </h2>
                  </div>
                  <Link href="/brinquedos" className="group inline-flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 rounded-full font-bold text-gray-600 hover:border-[#FE6845] hover:text-[#FE6845] transition-all">
                    Ver tudo <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {highlightedToys.map((toy) => (
                    <ToyCard key={toy.id} {...toy} />
                  ))}
                </div>
              </div>
            </section>

            {/* Purple Section (About) - Now inside the card but styled distinctively */}
            <section className="mb-24 relative overflow-hidden rounded-[40px] bg-[#7569DE] text-white p-8 md:p-16">
              <Blob1 className="absolute top-0 right-0 w-[500px] text-white/10" />

              <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <div className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm font-bold">Sobre Nós</div>
                  <h2 className="text-3xl md:text-5xl font-black leading-tight">Criando memórias <br />inésquecíveis</h2>
                  <p className="text-lg text-indigo-100">Levamos a diversão até você com segurança e qualidade. Equipe treinada e brinquedos higienizados.</p>
                  <div className="grid grid-cols-2 gap-6 pt-6">
                    <div>
                      <div className="text-4xl font-black text-[#FFB600]">500+</div>
                      <div className="text-sm opacity-80">Eventos</div>
                    </div>
                    <div>
                      <div className="text-4xl font-black text-[#9ECB45]">100%</div>
                      <div className="text-sm opacity-80">Aprovação</div>
                    </div>
                  </div>
                </div>
                <div className="relative aspect-video bg-black/20 rounded-3xl overflow-hidden flex items-center justify-center group cursor-pointer hover:scale-[1.02] transition-transform">
                  <div className="w-20 h-20 bg-white text-[#7569DE] rounded-full flex items-center justify-center shadow-lg">
                    <Play fill="currentColor" className="ml-1" />
                  </div>
                </div>
              </div>
            </section>

            <HowItWorks />

            <div className="my-24">
              <Gallery />
            </div>

            <FAQ />

            {/* Footer CTA */}
            <div className="mt-24 bg-[#FFEDD5] rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden">
              <Squiggle className="absolute top-10 left-10 w-24 text-[#FE6845] opacity-20" />
              <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                <h2 className="text-4xl md:text-5xl font-black text-[#FE6845]">Vamos agendar a diversão?</h2>
                <p className="text-xl text-gray-700">Não deixe para a última hora. Garanta os melhores brinquedos para sua data.</p>
                <Link
                  href="/contato"
                  className="inline-flex px-10 py-5 text-xl font-bold text-white bg-[#FE6845] rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all"
                >
                  Falar no WhatsApp
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}
