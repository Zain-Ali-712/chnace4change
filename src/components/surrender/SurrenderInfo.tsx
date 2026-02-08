'use client';

import Image from 'next/image';

export default function SurrenderInfo() {
    return (
        <section className="py-20 bg-slate-50 overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">

                    {/* Left Side - Text Content */}
                    <div className="w-full lg:w-1/2 order-2 lg:order-1">
                        <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-800 text-sm font-bold tracking-wide uppercase mb-6">
                            Our Process
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-6 leading-tight">
                            How We Can <span className="text-teal-600">Help</span>
                        </h2>

                        <div className="space-y-6 text-lg text-slate-600 leading-relaxed font-light">
                            <p>
                                We work on a case-by-case basis. If you need to surrender your dog, please fill in our application form, and we will be in contact.
                                <span className="block mt-2 font-bold text-orange-600 bg-orange-50 p-4 rounded-xl border border-orange-100 border-l-4 border-l-orange-500">
                                    Please note: We do not rehome aggressive dogs.
                                </span>
                            </p>

                            <p>
                                Chance4Change has no base of operations or kennels. All dogs that we take in are placed into homes with our dedicated foster families. Please be honest with the information that you provide as this directly relates to the safety of our fosters, their families, and us.
                            </p>

                            <div className="bg-teal-50 p-6 rounded-2xl border border-teal-100">
                                <h3 className="text-xl font-bold text-teal-800 mb-2">Our Key Concerns</h3>
                                <p className="text-teal-700 text-base">
                                    Our primary concerns are aggression towards people or other animals. However, please mention anything that might be helpful to assist us in finding the best suitable placement. Honesty is crucial for the safety of everyone involved.
                                </p>
                            </div>

                            <p className="text-sm text-slate-400 italic">
                                * Our committee is made up of a small number of passionate volunteers. We will get back to you as soon as we can, typically within a week or two.
                            </p>
                        </div>
                    </div>

                    {/* Right Side - Image */}
                    <div className="w-full lg:w-1/2 order-1 lg:order-2">
                        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl transition-all duration-500 group border-8 border-white">
                            <Image
                                src="/Foster-story1-1.jpg"
                                alt="Dog in foster care"
                                width={600}
                                height={800}
                                className="object-cover w-full h-[600px] group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-teal-900/50 to-transparent"></div>

                            {/* Floating Stats */}
                            <div className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg max-w-xs transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center text-teal-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase">Safe Placements</p>
                                        <p className="text-sm font-bold text-slate-900">Foster-Based Care</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Blob */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-100 rounded-full blur-3xl -z-10"></div>
                        <div className="absolute bottom-10 -left-10 w-40 h-40 bg-teal-100 rounded-full blur-3xl -z-10"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}
