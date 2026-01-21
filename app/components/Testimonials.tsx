import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        name: "Mariana Souza",
        role: "Mãe do Miguel",
        content: "O castelo chegou impecável e no horário combinado. As crianças amaram e brincaram o dia todo. Recomendo muito!",
        rating: 5,
    },
    {
        name: "Carlos Eduardo",
        role: "Organizador de Eventos",
        content: "Parceiros de confiança! Sempre indico a Pintando 7 para meus clientes. Equipamentos novos e seguros.",
        rating: 5,
    },
    {
        name: "Fernanda Lima",
        role: "Aniversário de 5 anos",
        content: "Ótimo atendimento desde o primeiro contato. O monitor foi super atencioso com as crianças. Nota 10!",
        rating: 5,
    },
];

export function Testimonials() {
    return (
        <section className="py-20 bg-gradient-to-br from-brand-purple/5 to-brand-pink/5 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-10 right-10 w-20 h-20 bg-brand-yellow/20 rounded-full blur-xl" />
                <div className="absolute bottom-10 left-10 w-32 h-32 bg-brand-green/20 rounded-full blur-xl" />
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                    Quem Brinca, <span className="text-brand-pink">Recomenda!</span>
                </h2>
                <p className="text-gray-500 text-lg max-w-2xl mx-auto text-center mb-16">
                    Veja o que nossos clientes dizem sobre a experiência Pintando 7.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, idx) => (
                        <div
                            key={idx}
                            className="bg-white p-8 rounded-3xl shadow-lg shadow-gray-100 relative mt-8 hover:-translate-y-2 transition-transform duration-300 border border-gray-100"
                        >
                            <div className="absolute -top-8 left-8 w-16 h-16 bg-brand-purple text-white rounded-2xl flex items-center justify-center transform -rotate-6 shadow-lg shadow-brand-purple/20">
                                <Quote size={32} />
                            </div>

                            <div className="mt-6 mb-6">
                                <div className="flex gap-1 mb-4">
                                    {[...Array(t.rating)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-brand-yellow text-brand-yellow" />
                                    ))}
                                </div>
                                <p className="text-gray-600 leading-relaxed italic">
                                    "{t.content}"
                                </p>
                            </div>

                            <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
                                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-xl font-bold text-brand-blue">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                                    <p className="text-sm text-gray-500">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
