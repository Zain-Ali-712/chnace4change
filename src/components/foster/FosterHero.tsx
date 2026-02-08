'use client';

import Image from 'next/image';
import { useState } from 'react';
import FosterForm from './FosterForm';

export default function FosterHero() {
    const [showForm, setShowForm] = useState(false);

    return (
        <>
            <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/Foster-heroSection.jpg"
                        alt="Foster a pet"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-6 leading-tight drop-shadow-lg">
                        Change a Life, <span className="text-teal-400">Foster a Pet</span>
                    </h1>
                    <p className="text-xl sm:text-2xl text-white/90 mb-10 leading-relaxed font-light drop-shadow-md max-w-2xl mx-auto">
                        Open your heart and home to a rescue animal in need. Fostering saves lives and creates space for more animals to be rescued.
                    </p>
                    <div className="flex justify-center">
                        <button
                            onClick={() => setShowForm(true)}
                            className="inline-block py-4 px-8 bg-teal-500 hover:bg-teal-600 text-white font-bold text-lg rounded-full shadow-xl shadow-teal-900/50 hover:scale-105 transition-all duration-300"
                        >
                            Apply to Foster
                        </button>
                    </div>
                </div>

                {/* Curved Bottom */}
                <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 z-20">
                    <svg className="w-full h-full text-slate-50" viewBox="0 0 1440 100" preserveAspectRatio="none">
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

            {/* Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-hidden">
                    <div className="w-full max-h-full">
                        <FosterForm onClose={() => setShowForm(false)} />
                    </div>
                </div>
            )}
        </>
    );
}
