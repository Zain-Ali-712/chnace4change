'use client';

import Image from 'next/image';

export default function DonateMedical() {
    return (
        <section className="bg-slate-50 overflow-hidden">

            {/* Top Section - Teal Background */}
            <div className="relative py-24 bg-teal-900 text-white">
                <div className="absolute inset-0 bg-[url('/pattern-background.jpg')] opacity-20 mix-blend-overlay"></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="flex flex-col lg:flex-row gap-16 items-center">
                        {/* Image Side - Main */}
                        <div className="w-full lg:w-1/2">
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-teal-800 group">
                                <Image
                                    src="/Donate-medical.jpg"
                                    alt="Vet treating a dog"
                                    width={800}
                                    height={600}
                                    className="object-cover w-full h-[500px] transform group-hover:scale-105 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 to-transparent"></div>
                                <div className="absolute bottom-8 left-8 right-8">
                                    <p className="text-teal-50 font-medium italic text-lg">
                                        "Max came to us with a broken leg. Currently undergoing physiotherapy, he is expected to make a full recovery."
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Content Side - Main */}
                        <div className="w-full lg:w-1/2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-teal-800 rounded-full flex items-center justify-center p-3 border border-teal-700">
                                    <svg className="w-8 h-8 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                                </div>
                                <h2 className="text-4xl sm:text-5xl font-display font-bold text-white">
                                    Help with <span className="text-teal-400">Medical Bills</span>
                                </h2>
                            </div>

                            <p className="text-xl text-teal-100 mb-8 leading-relaxed font-light">
                                Veterinary costs are our biggest expense. From routine vaccinations to emergency surgeries and long-term medication, ensuring our dogs are healthy and pain-free is our top priority.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div className="bg-teal-800/50 p-6 rounded-2xl border border-teal-700 hover:bg-teal-800 transition-colors">
                                    <h4 className="text-teal-300 font-bold mb-2 text-lg">Emergency Care</h4>
                                    <p className="text-teal-100 text-sm">Treating injuries, accidents, and sudden illnesses for incoming strays.</p>
                                </div>
                                <div className="bg-teal-800/50 p-6 rounded-2xl border border-teal-700 hover:bg-teal-800 transition-colors">
                                    <h4 className="text-teal-300 font-bold mb-2 text-lg">Rehabilitation</h4>
                                    <p className="text-teal-100 text-sm">Physiotherapy and ongoing treatments for older or injured dogs.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Section - Normal Color with Pattern */}
            <div className="relative py-24 bg-slate-50">
                <div className="absolute inset-0 bg-[url('/pattern-background.jpg')] opacity-5 mix-blend-multiply"></div>

                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        {/* Bottom Left - Detailed Info */}
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6">How Your Medical Donation Helps</h3>
                            <div className="space-y-6 text-slate-600 leading-relaxed">
                                <p>
                                    Every dog that enters our care receives a full health check. Many have never seen a vet before and require vaccinations, microchipping, and neutering before they are ready for adoption.
                                </p>
                                <p>
                                    Some cases are more severe. We take in dogs with chronic conditions, injuries from abuse, or illnesses that require complex surgery. We never turn a dog away because of medical costs, but we rely on your support to pay these bills.
                                </p>
                                <p>
                                    By donating to our medical fund, you are directly alleviating pain and giving these dogs the healthy future they deserve.
                                </p>
                            </div>
                            <div className="mt-10">
                                <a
                                    href="#donate-form"
                                    className="inline-flex items-center gap-2 text-white bg-teal-600 px-8 py-4 rounded-full font-bold hover:bg-teal-700 transition-all shadow-lg hover:-translate-y-1"
                                >
                                    Donate to Medical Fund
                                </a>
                            </div>
                        </div>

                        {/* Bottom Right - Image Grid */}
                        <div className="grid grid-cols-2 gap-6">
                            <div className="relative rounded-2xl overflow-hidden shadow-xl h-64 border-2 border-white group">
                                <Image
                                    src="/Donate-medical2.jpg"
                                    alt="Dog recovery"
                                    fill
                                    className="object-cover transform group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent"></div>
                            </div>
                            <div className="relative rounded-2xl overflow-hidden shadow-xl h-64 border-2 border-white group translate-y-8">
                                <Image
                                    src="/Donate-medical3.jpg"
                                    alt="Vet checkup"
                                    fill
                                    className="object-cover transform group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
