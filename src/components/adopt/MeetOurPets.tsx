'use client';

import Image from 'next/image';

const pets = [
    { name: 'Buddy', image: '/adopt3.jpg', story: 'Loves playing fetch and belly rubs.' },
    { name: 'Luna', image: '/adopt4.jpg', story: 'Gentle soul looking for a quiet home.' },
    { name: 'Max', image: '/adopt5.jpg', story: 'Energetic and ready for adventures.' },
    { name: 'Daisy', image: '/adopt6.jpg', story: 'Sweet puppy who loves cuddles.' },
    { name: 'Rocky', image: '/adopt7.jpg', story: 'Loyal companion and great protector.' },
    { name: 'Bella', image: '/adopt6-2.jpg', story: 'Perfect family dog, loves kids.' },
    { name: 'Charlie', image: '/kiri.jpg', story: 'Smart and eager to learn tricks.' },
    { name: 'Coco', image: '/Nelly.jpg', story: 'Playful spirit with a big heart.' },
];

export default function MeetOurPets() {
    return (
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-800 text-sm font-bold tracking-wide uppercase mb-4">
                        Looking for Homes
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900">
                        Meet Our <span className="text-teal-600">Available Pets</span>
                    </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pets.map((pet, index) => (
                        <div key={index} className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group h-80">
                            <Image
                                src={pet.image}
                                alt={pet.name}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>

                            <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-2xl font-bold text-white mb-1 drop-shadow-md">{pet.name}</h3>
                                <div className="w-12 h-1 bg-teal-500 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
