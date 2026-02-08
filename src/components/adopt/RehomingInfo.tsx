'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function RehomingInfo() {
    const [showDetails, setShowDetails] = useState(false);

    return (
        <section className="py-24 bg-white relative overflow-hidden">
            {/* Dog Icon Top Right - Larger Size */}
            <div className="absolute top-10 right-4 lg:right-10 z-20 animate-bounce-slow hidden lg:block">
                <Image
                    src="/dog-icon2.png"
                    alt="Dog Icon"
                    width={120}
                    height={120}
                    className="object-contain drop-shadow-md opacity-90"
                />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="bg-teal-50/50 rounded-[3rem] p-6 lg:p-12">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Image Side - Overflowing */}
                        <div className="relative lg:-ml-20 mt-8 lg:mt-0">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white w-full max-w-md mx-auto">
                                <Image
                                    src="/Adopted1.jpg"
                                    alt="Rehoming Love"
                                    width={500}
                                    height={500}
                                    className="object-cover w-full h-[400px] lg:h-[500px]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-tr from-teal-900/20 to-transparent"></div>
                            </div>
                            {/* Blob */}
                            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-orange-200 rounded-full blur-2xl -z-10"></div>
                        </div>

                        {/* Text Side - Inside Box */}
                        <div className="lg:pr-8">
                            <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-sm font-bold tracking-wide uppercase mb-4 shadow-sm">
                                Support & Compassion
                            </span>
                            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">
                                Want to find out more about <span className="text-teal-600">giving up your pet?</span>
                            </h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Whatever the reason for wanting to hand your pet into our care, we're ready to help. We provide a safe, judgment-free environment to ensure every dog finds a safe, loving forever home.
                            </p>

                            <button
                                onClick={() => setShowDetails(!showDetails)}
                                className="inline-flex items-center justify-center px-8 py-3 text-base font-bold text-white transition-all duration-200 bg-teal-600 rounded-xl hover:bg-teal-700 shadow-lg hover:shadow-xl hover:-translate-y-1"
                            >
                                Learn More
                            </button>

                            {/* Expandable Details */}
                            <div className={`mt-8 overflow-hidden transition-all duration-500 ease-in-out ${showDetails ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                <div className="bg-white rounded-2xl p-6 border border-teal-100 shadow-sm space-y-4">
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-lg mb-2">Our Rehoming Process</h4>
                                        <ul className="space-y-2 text-slate-600">
                                            <li className="flex items-start gap-3">
                                                <svg className="w-5 h-5 text-teal-500 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                                Judgment-free support.
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <svg className="w-5 h-5 text-teal-500 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                                Full medical checks & care.
                                            </li>
                                            <li className="flex items-start gap-3">
                                                <svg className="w-5 h-5 text-teal-500 mt-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                                Careful vetting of new homes.
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="pt-4 border-t border-slate-100">
                                        <h4 className="font-bold text-slate-900 text-lg mb-2">Contact Us</h4>
                                        <ul className="space-y-1 font-medium text-teal-700 text-sm">
                                            <li className="flex items-center gap-2">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                                <a href="mailto:admin@chance4change.co.nz" className="hover:underline">admin@chance4change.co.nz</a>
                                            </li>
                                            <li className="flex items-center gap-2">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                                <a href="tel:+64272644222" className="hover:underline">+64 27 264 4222</a>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
