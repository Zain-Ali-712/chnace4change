'use client';

export default function DonateStats() {
    const stats = [
        {
            value: '220,000',
            label: 'people reached with our advice and support',
            color: 'text-teal-600'
        },
        {
            value: '5,744',
            label: 'pets helped in their homes',
            color: 'text-teal-600'
        },
        {
            value: '3,018',
            label: 'requests answered from people needing to give up their pet',
            color: 'text-teal-600'
        },
        {
            value: '1,844',
            label: 'pets brought directly into our care at Chance4Change',
            color: 'text-teal-600'
        }
    ];

    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900">
                        How we've helped in the <span className="text-teal-600">past year...</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center group">
                            <div className={`text-4xl lg:text-5xl font-bold ${stat.color} mb-4 transform group-hover:scale-110 transition-transform duration-300 font-display`}>
                                {stat.value}
                            </div>
                            <p className="text-slate-600 font-medium leading-relaxed max-w-xs mx-auto">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
