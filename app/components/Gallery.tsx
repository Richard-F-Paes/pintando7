import Image from "next/image";
import { Instagram } from "lucide-react";

export function Gallery() {
    // Photos with different spans for Bento Grid effect
    const photos = [
        { src: "/images/toy-castle.png", span: "md:col-span-2 md:row-span-2", height: "h-64 md:h-96" }, // Large Item
        { src: "/images/toy-slide.png", span: "md:col-span-1 md:row-span-1", height: "h-64 md:h-48" },
        { src: "/images/toy-castle.png", span: "md:col-span-1 md:row-span-1", height: "h-64 md:h-48" },
        { src: "/images/toy-slide.png", span: "md:col-span-1 md:row-span-2", height: "h-64 md:h-96" }, // Tall Item
        { src: "/images/toy-castle.png", span: "md:col-span-1 md:row-span-1", height: "h-64 md:h-48" },
        { src: "/images/toy-slide.png", span: "md:col-span-1 md:row-span-1", height: "h-64 md:h-48" },
    ];

    return (
        <section className="py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <span className="text-[#FE6845] font-bold text-sm uppercase tracking-wider mb-2 block">Momentos Mágicos</span>
                        <h2 className="text-4xl md:text-5xl font-black text-gray-900">
                            Galeria da <span className="text-[#9ECB45]">Alegria</span>
                        </h2>
                    </div>

                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-tr from-purple-500 to-pink-500 text-white rounded-full font-bold shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                        <Instagram size={20} />
                        Siga no Instagram
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-min">
                    {photos.map((photo, idx) => (
                        <div
                            key={idx}
                            className={`relative rounded-[2rem] overflow-hidden group ${photo.span} ${photo.height}`}
                        >
                            {/* Background decoration for placeholder images (to look good without real photos) */}
                            <div className={`absolute inset-0 bg-gray-100 animate-in fade-in duration-700`} />

                            <Image
                                src={photo.src}
                                alt={`Galeria ${idx}`}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                            />

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white transform scale-50 group-hover:scale-100 transition-all duration-300">
                                    <span className="text-2xl">❤️</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
