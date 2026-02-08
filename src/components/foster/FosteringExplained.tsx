import Image from 'next/image';
import Button from '@/components/ui/Button';

export default function FosteringExplained() {
    return (
        <section className="relative py-16 lg:py-24 bg-slate-50 overflow-hidden">

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Column - Image with Floating Effect */}
                    <div className="relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl transform lg:-rotate-2 hover:rotate-0 transition-transform duration-500 ease-in-out border-8 border-white z-10">
                            <Image
                                src="/Foster2.jpg"
                                alt="Fostering happiness"
                                width={800}
                                height={600}
                                className="object-cover w-full h-[500px]"
                            />

                            {/* Floating Label */}
                            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg z-20 border border-teal-100">
                                <span className="flex items-center gap-2 text-teal-800 font-bold">
                                    <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
                                    Fostering saves lives
                                </span>
                            </div>
                        </div>

                        {/* Decorative Background Elements */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-teal-100 rounded-full blur-3xl opacity-50 -z-10"></div>
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-100 rounded-full blur-2xl opacity-60 -z-10"></div>
                    </div>

                    {/* Right Column - Text Content */}
                    <div className="lg:pl-8">
                        <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-sm font-bold tracking-wide uppercase mb-6">
                            About Fostering
                        </span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-8 leading-tight">
                            What is <span className="text-teal-600">Fostering?</span>
                        </h2>

                        <div className="prose prose-lg text-slate-600 mb-10">
                            <p className="mb-4">
                                Fostering is one of the most rewarding ways to help animals in need. It involves temporarily caring for a rescue pet in your own home until they find their forever family.
                            </p>
                            <p className="mb-4">
                                By opening your home, you provide a safe, loving environment where pets can recover from stress, heal from injuries, or simply learn what it means to be loved. This crucial step helps them transition successfully into their permanent homes.
                            </p>
                            <p>
                                Fostering is completely free! We provide all the food, supplies, and veterinary care. All you need to provide is love, patience, and a safe space.
                            </p>
                        </div>

                        <Button href="#foster-form" variant="outline" size="lg" className="border-teal-600 text-teal-700 hover:bg-teal-50">
                            How can I foster?
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
