'use client';

import Image from 'next/image';

const adoptedDogs = [
    {
        name: 'Peanut',
        image: '/Adopted1.jpg',
        story: "Peanut is a beautiful, confident girl with a big love for exploring the world around her."
    },
    {
        name: 'Ruby',
        image: '/Adopted2.jpg',
        story: "Ruby is a confident, playful pup who loves discovering new things and throws herself into life paws first."
    },
    {
        name: 'Cub',
        image: '/Adopted3.jpg',
        story: "Cub is a bright, cheeky and cheerful pup who is always up for an adventure."
    }
];

export default function AdoptedStories() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-sm font-bold tracking-wide uppercase mb-4">
                        Success Stories
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900">
                        Happily <span className="text-teal-600">Rehomed</span>
                    </h2>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {adoptedDogs.map((dog, index) => (
                        <div key={index} className="relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 group h-[400px]">
                            {/* Full Height Image */}
                            <Image
                                src={dog.image}
                                alt={dog.name}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />

                            {/* Gradient Overlay for Text Visibility */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                            {/* Content Bottom */}
                            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-3xl font-display font-bold text-white mb-2">{dog.name}</h3>
                                <div className="w-16 h-1 bg-orange-500 rounded-full mb-4"></div>
                                <p className="text-slate-100 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-3">
                                    "{dog.story}"
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
