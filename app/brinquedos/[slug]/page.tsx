"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft, Calendar, Clock, MapPin, Check, Send } from "lucide-react";
import { toys } from "@/app/lib/toys";
import { Blob1, Blob2 } from "@/app/components/Blobs";

export default function ProductPage() {
    const params = useParams();
    const slug = params.slug as string;
    const toy = toys.find(t => t.slug === slug);

    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [address, setAddress] = useState("");
    const [name, setName] = useState("");

    if (!toy) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">Brinquedo não encontrado 😕</h1>
                <p className="text-gray-500 mb-8">O brinquedo que você procura não existe ou foi removido.</p>
                <Link href="/brinquedos" className="text-brand-blue font-bold hover:underline">
                    Voltar para o Catálogo
                </Link>
            </div>
        );
    }

    const handleWhatsApp = (e: React.FormEvent) => {
        e.preventDefault();
        if (!date || !time || !address || !name) {
            alert("Por favor, preencha todos os campos para continuar.");
            return;
        }

        const message = `*Olá! Gostaria de alugar o ${toy.title}* 🎈\n\n` +
            `📅 *Data:* ${date}\n` +
            `⏰ *Horário:* ${time}\n` +
            `📍 *Local:* ${address}\n` +
            `👋 *Meu Nome:* ${name}\n\n` +
            `Poderia me confirmar a disponibilidade e o valor do frete?`;

        const url = `https://wa.me/55999999999?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20 relative overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <Blob1 className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px]" />
                <Blob2 className="absolute bottom-[10%] left-[-10%] w-[500px] h-[500px]" />
            </div>

            {/* Breadcrumb */}
            <div className="bg-white border-b border-gray-100 relative z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <Link href="/brinquedos" className="inline-flex items-center text-gray-500 hover:text-brand-blue transition-colors font-medium">
                        <ChevronLeft size={20} className="mr-1" /> Voltar para Brinquedos
                    </Link>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                    {/* Left Column: Images */}
                    <div className="space-y-6">
                        <div className="relative aspect-square w-full rounded-3xl overflow-hidden bg-white shadow-xl shadow-gray-100 border border-gray-100">
                            <div className={`w-full h-full bg-gray-100 flex items-center justify-center text-gray-300`}>
                                <Image
                                    src={toy.image}
                                    alt={toy.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-1">Dimensões</h4>
                                <p className="text-gray-600">{toy.dimensions}</p>
                            </div>
                            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-1">Capacidade</h4>
                                <p className="text-gray-600">{toy.capacity || "Consulte"}</p>
                            </div>
                        </div>

                        <div className="bg-brand-yellow/10 p-8 rounded-3xl border border-brand-yellow/20">
                            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Check className="text-brand-green" /> Incluso no Aluguel:
                            </h3>
                            <ul className="space-y-2">
                                {toy.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                                        <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                                        {feature}
                                    </li>
                                ))}
                                <li className="flex items-center gap-2 text-gray-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                                    Montagem e Desmontagem
                                </li>
                                <li className="flex items-center gap-2 text-gray-700">
                                    <span className="w-1.5 h-1.5 rounded-full bg-brand-yellow" />
                                    Período de 5 horas
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Right Column: Info & Booking */}
                    <div className="lg:sticky lg:top-24 space-y-8">
                        <div>
                            <h1 className="text-4xl font-bold text-gray-900 mb-2">{toy.title}</h1>
                            <div className="flex items-center gap-4 mb-6">
                                <span className="text-3xl font-bold text-brand-blue">
                                    {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(toy.price)}
                                </span>
                                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
                                    Disponível
                                </span>
                            </div>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                {toy.description}
                            </p>
                        </div>

                        {/* Booking Form Card */}
                        <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-blue via-brand-purple to-brand-pink" />

                            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <Calendar className="text-brand-purple" />
                                Agendar Agora
                            </h3>

                            <form onSubmit={handleWhatsApp} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Data do Evento</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="date"
                                            required
                                            value={date}
                                            onChange={(e) => setDate(e.target.value)}
                                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Horário</label>
                                        <div className="relative">
                                            <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                            <input
                                                type="time" // Simple time input or text "14:00 às 19:00"
                                                required
                                                placeholder="Início"
                                                value={time}
                                                onChange={(e) => setTime(e.target.value)}
                                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">Seu Nome</label>
                                        <input
                                            type="text"
                                            required
                                            placeholder="Nome"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-2">Local do Evento (Bairro/Cidade)</label>
                                    <div className="relative">
                                        <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <input
                                            type="text"
                                            required
                                            placeholder="Ex: Centro, São Paulo"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-purple/20 focus:border-brand-purple outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl hover:bg-[#20bd5a] hover:scale-[1.02] transition-all shadow-xl shadow-green-900/10 flex items-center justify-center gap-2 group"
                                >
                                    <Send className="group-hover:translate-x-1 transition-transform" />
                                    Solicitar via WhatsApp
                                </button>
                                <p className="text-xs text-center text-gray-400 mt-4">
                                    Você será redirecionado para o WhatsApp para confirmar a disponibilidade.
                                </p>
                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
