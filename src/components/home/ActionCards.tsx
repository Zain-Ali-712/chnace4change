import Image from 'next/image';
import Link from 'next/link';

export default function ActionCards() {
    const actions = [
        {
            title: 'Adopt',
            description: 'Give a rescue pet their forever home and experience unconditional love.',
            icon: '/Adopt-icon.png',
            href: '/adopt',
            color: 'from-teal-500 to-teal-600'
        },
        {
            title: 'Foster',
            description: 'Provide temporary care and help pets transition to their new families.',
            icon: '/Foster-icon.png',
            href: '/foster',
            color: 'from-orange-500 to-orange-600'
        },
        {
            title: 'Donate',
            description: 'Support our mission to rescue and care for pets in need.',
            icon: '/Donate-icon.png',
            href: '/donate',
            color: 'from-teal-600 to-teal-700'
        }
    ];

    return (
        <section className="relative py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative pt-8">
                <div className="grid md:grid-cols-3 gap-8">
                    {actions.map((action, index) => (
                        <Link
                            key={action.title}
                            href={action.href}
                            className="group"
                        >
                            <div className="bg-gradient-to-br from-white to-slate-50 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border-2 border-slate-100 hover:border-teal-200 h-full">
                                {/* Icon */}
                                <div className="mb-6 flex justify-center">
                                    <div className="relative w-32 h-32 rounded-2xl bg-gradient-to-br from-teal-50 to-orange-50 p-5 group-hover:scale-110 transition-transform duration-300 shadow-md">
                                        <Image
                                            src={action.icon}
                                            alt={`${action.title} Icon`}
                                            fill
                                            className="object-contain p-3"
                                        />
                                    </div>
                                </div>

                                {/* Title */}
                                <h3 className={`text-2xl font-display font-bold text-center mb-4 bg-gradient-to-r ${action.color} text-transparent bg-clip-text`}>
                                    {action.title}
                                </h3>

                                {/* Description */}
                                <p className="text-slate-600 text-center leading-relaxed mb-6">
                                    {action.description}
                                </p>

                                {/* Learn More Link */}
                                <div className="flex items-center justify-center gap-2 text-teal-600 font-semibold group-hover:gap-3 transition-all">
                                    <span>Learn More</span>
                                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                                    </svg>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
