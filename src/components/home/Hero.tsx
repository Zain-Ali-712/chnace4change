import Image from 'next/image';
import Button from '@/components/ui/Button';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-slate-50 pt-12 pb-20 lg:pt-20 lg:pb-32 w-full">
            {/* Background Pattern - Flipped Horizontally */}
            <div className="absolute inset-0 bg-[url('/pattern-background.jpg')] opacity-20 mix-blend-multiply bg-cover bg-no-repeat pointer-events-none scale-x-[-1]"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
                    {/* Text Content */}
                    <div className="text-center lg:text-left mx-auto lg:mx-0 max-w-2xl animate-fade-in-up">
                        <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-sm font-semibold tracking-wide uppercase mb-6 shadow-sm hover:scale-105 transition-transform">
                            Welcome to Chance4Change
                        </span>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-slate-900 leading-tight mb-6">
                            Every Pet Deserves a <span className="text-teal-600 relative inline-block">Second Chance
                                <svg className="absolute w-full h-3 -bottom-2 left-0 text-teal-200 -z-10 opacity-70" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                                </svg>
                            </span>
                        </h1>
                        <p className="text-lg sm:text-xl text-slate-600 mb-8 leading-relaxed">
                            Chance4Change is dedicated to connecting abandoned and neglected pets with loving forever homes. We believe that every animal deserves love, care, and a safe place to call home.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <Button href="/adopt" variant="primary" size="lg" className="shadow-xl shadow-teal-200/50">
                                Adopt a Pet
                            </Button>
                            <Button href="/donate" variant="outline" size="lg">
                                Make a Donation
                            </Button>
                        </div>
                    </div>

                    {/* Hero Image */}
                    <div className="relative mx-auto w-full max-w-lg lg:max-w-none px-4 lg:px-0 flex justify-center lg:justify-end">
                        <div className="relative">
                            {/* Decorative Elements - Multiple Blobs */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-teal-100 to-orange-100 rounded-full blur-3xl opacity-60 mix-blend-multiply -z-10 animate-pulse"></div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-teal-200 rounded-full blur-2xl opacity-40 -z-10"></div>
                            <div className="absolute bottom-0 left-0 w-40 h-40 bg-orange-200 rounded-full blur-2xl opacity-40 -z-10"></div>

                            {/* Main Image Container - No Tilt */}
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-4 ring-white transition-all duration-700 ease-out group max-w-xl">
                                <Image
                                    src="/Nelly.jpg"
                                    alt="Dog waiting for adoption"
                                    width={800}
                                    height={600}
                                    priority
                                    className="object-cover w-full h-auto transform group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            </div>

                            {/* Bottom Floating Card Only */}
                            <div className="absolute -bottom-10 -right-10 bg-white p-4 rounded-xl shadow-xl border border-teal-50 animate-float z-20 hidden sm:block">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-teal-100 rounded-full text-teal-600">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Status</p>
                                        <p className="text-sm font-bold text-slate-900">Looking for Love</p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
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
        </section >
    );
}
