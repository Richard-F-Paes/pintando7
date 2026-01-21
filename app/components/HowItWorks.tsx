import { MousePointerClick, CalendarCheck, PartyPopper } from "lucide-react";

export function HowItWorks() {
    const steps = [
        {
            icon: MousePointerClick,
            title: "1. Escolha",
            description: "Navegue pelo nosso catálogo e escolha os brinquedos favoritos.",
            bg: "bg-orange-50",
            iconColor: "text-[#FE6845]",
            border: "border-orange-100"
        },
        {
            icon: CalendarCheck,
            title: "2. Agende",
            description: "Confira a disponibilidade e reserve a data pelo WhatsApp.",
            bg: "bg-purple-50",
            iconColor: "text-[#7569DE]",
            border: "border-purple-100"
        },
        {
            icon: PartyPopper,
            title: "3. Divirta-se",
            description: "Nós entregamos, montamos e a festa está garantida!",
            bg: "bg-yellow-50",
            iconColor: "text-[#FFB600]",
            border: "border-yellow-100"
        },
    ];

    return (
        <section className="py-24 relative overflow-hidden bg-white rounded-[60px] shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-[#FE6845] font-bold text-sm uppercase tracking-wider mb-2 block">Passo a Passo</span>
                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                        Como <span className="text-[#A463FF]">Funciona?</span>
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
                        É muito simples garantir a alegria da festa em apenas 3 passos.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 -z-10" />

                    {steps.map((step, idx) => (
                        <div key={idx} className={`group relative bg-white p-8 rounded-[2rem] border-2 ${step.border} shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center h-full`}>
                            <div className={`w-20 h-20 rounded-2xl ${step.bg} ${step.iconColor} flex items-center justify-center mb-6 text-3xl transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                                <step.icon size={40} strokeWidth={2.5} />
                            </div>
                            <h3 className="text-2xl font-black text-gray-800 mb-3">{step.title}</h3>
                            <p className="text-gray-500 font-medium leading-relaxed">{step.description}</p>

                            {/* Step Number Background */}
                            <span className="absolute -bottom-4 -right-4 text-9xl font-black text-gray-50 opacity-50 select-none -z-10 group-hover:opacity-100 group-hover:text-gray-100 transition-all">
                                {idx + 1}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
