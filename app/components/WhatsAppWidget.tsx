import Link from "next/link";
import { MessageCircle } from "lucide-react";

export function WhatsAppWidget() {
    return (
        <Link
            href="https://wa.me/55999999999"
            target="_blank"
            className="fixed bottom-6 right-6 z-50 group"
            aria-label="Fale conosco no WhatsApp"
        >
            <span className="absolute top-0 right-0 -mt-2 -mr-2 flex h-4 w-4">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-red border-2 border-white"></span>
            </span>

            <div className="bg-[#25D366] p-4 rounded-full shadow-lg shadow-green-900/20 text-white transform hover:scale-110 hover:rotate-6 transition-all duration-300 flex items-center gap-2 overflow-hidden max-w-[60px] hover:max-w-xs group-hover:pr-6">
                <MessageCircle size={32} strokeWidth={2.5} />
                <span className="font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Orçamento Rápido
                </span>
            </div>
        </Link>
    );
}
