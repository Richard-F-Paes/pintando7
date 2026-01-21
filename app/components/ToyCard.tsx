import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";

interface ToyCardProps {
    slug: string;
    title: string;
    description: string;
    price: number | string;
    image: string;
    rating?: number;
}

export function ToyCard({ slug, title, description, price, image, rating = 5 }: ToyCardProps) {
    // Format price if it's a number
    const formattedPrice = typeof price === 'number'
        ? new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price)
        : price;

    return (
        <div className="group bg-white rounded-3xl p-4 shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-brand-blue/10 transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 flex flex-col h-full">
            <div className="relative h-64 w-full rounded-2xl overflow-hidden mb-4 bg-gray-100">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                <Link href={`/brinquedos/${slug}`}>
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500 cursor-pointer"
                    />
                </Link>
                <div className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-sm font-bold text-brand-blue shadow-lg">
                    {formattedPrice}
                </div>
            </div>

            <div className="px-2 flex flex-col flex-grow">

                <Link href={`/brinquedos/${slug}`}>
                    <h3 className="text-xl font-bold text-center text-gray-900 mb-2 group-hover:text-brand-blue transition-colors cursor-pointer">
                        {title}
                    </h3>
                </Link>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2 flex-grow">
                    {description}
                </p>
                <Link
                    href={`/brinquedos/${slug}`}
                    className="w-full bg-gray-50 text-gray-900 font-bold py-3 rounded-xl hover:bg-brand-red hover:text-white transition-all text-center"
                >
                    Ver Detalhes
                </Link>
            </div>
        </div>
    );
}
