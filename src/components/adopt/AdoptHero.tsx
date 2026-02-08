'use client';

import Image from 'next/image';

export default function AdoptHero() {
    return (
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/adopt-hero1.jpg"
                    alt="Adoption Hero" // Keeping generic as specific hero image wasn't requested, reusing a good quality one or similar
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/50"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight drop-shadow-lg">
                    Pets Adoption and <span className="text-teal-400">Rehoming</span>
                </h1>
                <p className="text-xl sm:text-2xl text-white/90 mb-10 leading-relaxed font-light drop-shadow-md max-w-2xl mx-auto">
                    Find your perfect companion or help a pet finding a loving new home. We are here to support every step of the journey.
                </p>
            </div>

            {/* Curved Bottom - Convex Style */}
            <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 z-20 text-white">
                <svg className="w-full h-full" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path fill="currentColor" d="M0,100 C480,0 960,0 1440,100 Z"></path>
                </svg>
                {/* Centered Dog Icon in White Circle - Overlapping */}
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 translate-y-1/2 z-30">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-full flex items-center justify-center shadow-lg border-4 border-slate-50">
                        <div className="relative w-12 h-12 sm:w-16 sm:h-16">
                            <Image
                                src="/dogs-icon.png"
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
