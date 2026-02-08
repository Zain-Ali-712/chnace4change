'use client';

import Image from 'next/image';

export default function DonateFood() {
    return (
        <section className="py-24 bg-teal-100/50 relative overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-50/50 rounded-l-[5rem] -z-10"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Content */}
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center p-3">
                                <Image src="/dogs-icon.png" alt="Food Icon" width={80} height={80} className="object-contain" />
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-900">
                                Help with <span className="text-orange-500">Food</span>
                            </h2>
                        </div>

                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            Proper nutrition is the foundation of recovery for our rescue dogs. Many arrive malnourished, underweight, or suffering from digestive issues due to neglect.
                        </p>
                        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                            We provide high-quality, specialized diets to help them regain their strength and vitality. Your donation keeps our pantry stocked and our bowls full.
                        </p>

                        <ul className="space-y-4 mb-10">
                            <li className="flex items-center gap-3 text-slate-700 font-medium">
                                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                                £15 feeds a medium-sized dog for a week
                            </li>
                            <li className="flex items-center gap-3 text-slate-700 font-medium">
                                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                                £50 provides special prescription diet food
                            </li>
                            <li className="flex items-center gap-3 text-slate-700 font-medium">
                                <div className="w-2 h-2 rounded-full bg-orange-500"></div>
                                £100 stocks our puppy nursery with milk and weaning food
                            </li>
                        </ul>
                    </div>

                    {/* Image Grid - 4 Images */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-4 mt-8">
                            <div className="relative rounded-2xl overflow-hidden shadow-lg h-60 group">
                                <Image src="/donate-food.jpg" alt="Feeding dog" fill className="object-cover group-hover:scale-110 transition duration-700" />
                            </div>
                            <div className="relative rounded-2xl overflow-hidden shadow-lg h-48 group">
                                <Image src="/Donate-food3.jpg" alt="Donated food" fill className="object-cover group-hover:scale-110 transition duration-700" />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="relative rounded-2xl overflow-hidden shadow-lg h-48 group">
                                <Image src="/donate-food4.jpg" alt="Hungry puppy" fill className="object-cover group-hover:scale-110 transition duration-700" />
                            </div>
                            <div className="relative rounded-2xl overflow-hidden shadow-lg h-80 group">
                                <Image src="/donate-food2.jpg" alt="Happy dog eating" fill className="object-cover group-hover:scale-110 transition duration-700" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
