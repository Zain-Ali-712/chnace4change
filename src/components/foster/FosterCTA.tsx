'use client';

import { useState } from 'react';
import Image from 'next/image';
import FosterForm from './FosterForm';

export default function FosterCTA() {
    const [showForm, setShowForm] = useState(false);

    return (
        <section className="relative py-20 bg-gradient-to-br from-teal-500 to-teal-700 overflow-hidden text-center">
            {/* Background Patterns */}
            <div className="absolute inset-0 opacity-10 bg-[url('/pattern-background.jpg')] bg-cover mix-blend-overlay"></div>


            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-tight">
                        Ready to Make a Difference?
                    </h2>
                    <p className="text-xl text-teal-50 leading-relaxed font-light">
                        Every foster home opens a door for another rescue. Join our fostering family today and be the bridge to a pet's forever happiness. It starts with you.
                    </p>
                    <button
                        onClick={() => setShowForm(true)}
                        className="inline-block py-4 px-10 bg-white text-teal-700 font-bold text-lg rounded-full shadow-xl hover:bg-orange-50 hover:text-teal-800 hover:scale-105 transition-all duration-300 transform"
                    >
                        Apply to Foster Now
                    </button>
                </div>
            </div>

            {/* Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-hidden">
                    <div className="w-full max-h-full">
                        <FosterForm onClose={() => setShowForm(false)} />
                    </div>
                </div>
            )}
        </section>
    );
}
