import { Phone, Mail, MapPin, Send } from "lucide-react";

export const metadata = {
    title: "Fale Conosco - Pintando 7",
    description: "Entre em contato para solicitar um orçamento ou tirar dúvidas.",
};

export default function Contact() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                {/* Contact Info */}
                <div className="space-y-8 animate-in slide-in-from-left duration-700">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Vamos Planejar <br />
                            <span className="text-brand-blue">Sua Festa?</span>
                        </h1>
                        <p className="text-xl text-gray-500 leading-relaxed">
                            Preencha o formulário ou entre em contato pelos nossos canais diretos. Estamos ansiosos para fazer parte do seu evento!
                        </p>
                    </div>

                    <div className="space-y-6">
                        <ContactItem
                            icon={Phone}
                            title="Telefone / WhatsApp"
                            value="(99) 99999-9999"
                            color="text-brand-green"
                            bg="bg-brand-green/10"
                        />
                        <ContactItem
                            icon={Mail}
                            title="E-mail"
                            value="contato@pintando7.com.br"
                            color="text-brand-blue"
                            bg="bg-brand-blue/10"
                        />
                        <ContactItem
                            icon={MapPin}
                            title="Localização"
                            value="São Paulo, SP - Atendemos toda a região"
                            color="text-brand-red"
                            bg="bg-brand-red/10"
                        />
                    </div>

                    <div className="p-6 bg-brand-yellow/10 rounded-3xl border border-brand-yellow/20">
                        <h3 className="font-bold text-gray-900 text-lg mb-2">Horário de Atendimento</h3>
                        <p className="text-gray-600">Segunda a Sexta: 09h às 18h</p>
                        <p className="text-gray-600">Sábado: 09h às 14h</p>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 animate-in slide-in-from-right duration-700">
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Seu Nome</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                                    placeholder="João Silva"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Seu Telefone</label>
                                <input
                                    type="tel"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                                    placeholder="(11) 99999-9999"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Data do Evento</label>
                            <input
                                type="date"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Mensagem</label>
                            <textarea
                                rows={4}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all resize-none"
                                placeholder="Gostaria de saber mais sobre o Castelo Encantado..."
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-brand-blue text-white font-bold py-4 rounded-xl hover:bg-brand-blue/90 hover:scale-[1.02] transition-all shadow-xl shadow-brand-blue/20 flex items-center justify-center gap-2"
                        >
                            <Send size={20} />
                            Enviar Mensagem
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}

function ContactItem({ icon: Icon, title, value, color, bg }: any) {
    return (
        <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-2xl ${bg} ${color} flex items-center justify-center shrink-0`}>
                <Icon size={24} />
            </div>
            <div>
                <h3 className="font-bold text-gray-900">{title}</h3>
                <p className="text-gray-600">{value}</p>
            </div>
        </div>
    );
}
