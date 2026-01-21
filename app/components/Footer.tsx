import Link from "next/link";
import { Facebook, Instagram, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Brand Info */}
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-red to-brand-blue">
                            Pintando 7
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                            Transformando sua festa em um momento inesquecível com os melhores brinquedos infláveis da região.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg mb-6">Navegação</h4>
                        <ul className="space-y-3">
                            <li><Link href="/" className="text-gray-600 hover:text-brand-blue transition-colors">Início</Link></li>
                            <li><Link href="/brinquedos" className="text-gray-600 hover:text-brand-blue transition-colors">Nossos Brinquedos</Link></li>
                            <li><Link href="/sobre" className="text-gray-600 hover:text-brand-blue transition-colors">Sobre Nós</Link></li>
                            <li><Link href="/contato" className="text-gray-600 hover:text-brand-blue transition-colors">Fale Conosco</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg mb-6">Contato</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-gray-600">
                                <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green">
                                    <Phone size={20} />
                                </div>
                                <span>(99) 99999-9999</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-600">
                                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                                    <Mail size={20} />
                                </div>
                                <span>contato@pintando7.com.br</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-600">
                                <div className="w-10 h-10 rounded-full bg-brand-red/10 flex items-center justify-center text-brand-red">
                                    <MapPin size={20} />
                                </div>
                                <span>São Paulo, SP</span>
                            </li>
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-bold text-gray-900 text-lg mb-6">Siga-nos</h4>
                        <div className="flex gap-4">
                            <Link href="#" className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-brand-red hover:text-white transition-all transform hover:-translate-y-1">
                                <Instagram size={24} />
                            </Link>
                            <Link href="#" className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-600 hover:bg-brand-blue hover:text-white transition-all transform hover:-translate-y-1">
                                <Facebook size={24} />
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-100 text-center text-gray-400">
                    <p>© {new Date().getFullYear()} Pintando 7 Aluguel de Brinquedos. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
}
