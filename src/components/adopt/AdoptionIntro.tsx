'use client';

import { useState } from 'react';
import Image from 'next/image';
import AdoptionForm from './AdoptionForm';

export default function AdoptionIntro() {
    const [showForm, setShowForm] = useState(false);

    return (
        <section className="py-20 lg:py-28 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left content */}
                    <div className="order-2 lg:order-1">
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                            Adopt a <span className="text-teal-600">Pet Dog</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            Giving a rescue dog a second chance is one of the most rewarding experiences. Our adoption process is designed to find the perfect match for both you and the dog, ensuring a lifetime of happiness together.
                        </p>

                        <div className="mb-8 space-y-4">
                            <h3 className="font-bold text-slate-800 text-xl">Why Adopt from Chance4Change?</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3 text-slate-600">
                                    <svg className="w-6 h-6 text-teal-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    <span><strong>Vet Checked & Healthy:</strong> All our dogs are desexed, vaccinated, and microchipped.</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-600">
                                    <svg className="w-6 h-6 text-teal-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    <span><strong>Temperament Tested:</strong> We know our dogs personalities well to help you find the right fit.</span>
                                </li>
                                <li className="flex items-start gap-3 text-slate-600">
                                    <svg className="w-6 h-6 text-teal-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                    <span><strong>Lifetime Support:</strong> We offer ongoing advice and support for your new family member.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => setShowForm(true)}
                                className="inline-flex items-center justify-center px-8 py-4 text-base font-bold text-white transition-all duration-200 bg-teal-600 rounded-full hover:bg-teal-700 shadow-lg hover:shadow-xl hover:-translate-y-1"
                            >
                                Start Adoption Application
                            </button>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="order-1 lg:order-2 relative flex justify-center">
                        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl transition-transform duration-500 w-full max-w-md">
                            <Image
                                src="/adopt7.jpg"
                                alt="Dog for adoption"
                                width={500}
                                height={600}
                                className="object-cover w-full h-[350px] lg:h-[450px]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>

                            {/* Floating Label */}
                            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-teal-50 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Ready for Love</p>
                                        <p className="text-sm font-bold text-slate-900">Find Your Soulmate</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative Elements */}
                        <div className="absolute -z-10 top-10 -right-4 w-32 h-32 bg-orange-100 rounded-full blur-2xl"></div>
                        <div className="absolute -z-10 bottom-10 -left-4 w-32 h-32 bg-teal-100 rounded-full blur-2xl"></div>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-hidden">
                    <div className="w-full max-h-full">
                        <AdoptionForm onClose={() => setShowForm(false)} />
                    </div>
                </div>
            )}
        </section>
    );
}
