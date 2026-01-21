export function Stats() {
    const stats = [
        { value: "+500", label: "Festas Realizadas" },
        { value: "50+", label: "Opções de Brinquedos" },
        { value: "100%", label: "Clientes Felizes" },
        { value: "5 Anos", label: "De História" },
    ];

    return (
        <section className="py-16 bg-brand-blue text-white relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/confetti.png')]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/10">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="p-4">
                            <div className="text-4xl md:text-5xl font-bold mb-2 text-brand-yellow">{stat.value}</div>
                            <div className="text-brand-blue-100 font-medium">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
