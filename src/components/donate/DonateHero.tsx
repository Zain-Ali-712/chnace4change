'use client';

import Image from 'next/image';

export default function DonateHero() {
    return (
        <section className="relative h-[90vh] min-h-[600px] flex flex-col justify-center pb-20 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/Donation-hero.jpg"
                    alt="Donate to help pets"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-3xl animate-fade-in-up">
                    <span className="inline-block py-2 px-4 rounded-full bg-teal-500/90 text-white text-sm font-bold tracking-wide uppercase mb-6 backdrop-blur-sm border border-teal-400/50 shadow-lg">
                        Make a Difference
                    </span>
                    <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-8 drop-shadow-lg">
                        Your Support <br />
                        <span className="text-teal-400">Changed Their Lives</span>
                    </h1>
                    <p className="text-xl sm:text-2xl text-slate-100 mb-10 leading-relaxed font-light drop-shadow-md max-w-2xl">
                        With your help, we can provide essential care, food, and medical treatment to abandoned animals waiting for their forever homes.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="#donate-form"
                            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-teal-900 transition-all duration-300 bg-white rounded-full hover:bg-orange-50 hover:text-orange-900 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,165,0,0.5)] hover:-translate-y-1"
                        >
                            Donate Now
                        </a>
                    </div>
                </div>
            </div>

            {/* Bottom Curve */}
            <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 z-20">
                <svg className="w-full h-full text-slate-50" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path fill="currentColor" d="M0,100 C480,0 960,0 1440,100 Z"></path>
                </svg>
                {/* Centered Dog Icon in White Circle */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 translate-y-1/2 z-30">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-slate-50">
                        <div className="relative w-12 h-12 sm:w-16 sm:h-16">
                            <Image
                                src="/dog-icon2.png"
                                alt="Dog Icon"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
