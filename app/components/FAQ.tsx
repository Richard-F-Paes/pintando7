"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

const faqs = [
    {
        question: "Como funciona a locação?",
        answer: "É simples! Escolha os brinquedos, entre em contato para verificar disponibilidade na data da sua festa e reserve. Nós levamos, montamos e retiramos.",
    },
    {
        question: "Qual o tamanho necessário para os brinquedos?",
        answer: "Cada brinquedo tem uma medida específica, disponível no catálogo. É necessário ter pelo menos 1 metro livre ao redor do brinquedo para segurança.",
    },
    {
        question: "Os brinquedos são higienizados?",
        answer: "Sim! Todos os nossos brinquedos passam por limpeza rigorosa antes de cada evento e manutenção periódica.",
    },
    {
        question: "Atendem quais regiões?",
        answer: "Atendemos toda a região metropolitana de São Paulo. Consulte taxa de deslocamento para seu CEP.",
    },
    {
        question: "Quanto tempo dura a locação?",
        answer: "O período padrão é de 5 horas de festa, mas podemos personalizar conforme sua necessidade.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-20 bg-brand-yellow/10 relative">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                    Dúvidas <span className="text-brand-blue">Frequentes</span>
                </h2>

                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <div
                            key={idx}
                            className="border border-gray-100 rounded-2xl overflow-hidden hover:border-brand-blue/30 transition-colors"
                        >
                            <button
                                onClick={() => setOpenIndex(prev => prev === idx ? null : idx)}
                                className="w-full flex items-center justify-between p-6 text-left bg-gray-50/50 hover:bg-gray-50 transition-colors"
                            >
                                <span className="font-bold text-lg text-gray-800">{faq.question}</span>
                                <ChevronDown
                                    className={`text-brand-blue transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""}`}
                                />
                            </button>

                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? "max-h-48 opacity-100" : "max-h-0 opacity-0"
                                    }`}
                            >
                                <div className="p-6 pt-0 text-gray-600 leading-relaxed bg-gray-50/50">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
