'use client';

import Image from 'next/image';
import { useState } from 'react';

interface Pet {
    id: number;
    name: string;
    gender: 'Male' | 'Female';
    sponsored: boolean;
    collar?: string;
    description: string;
    image: string;
}

const petsData: Pet[] = [
    {
        id: 1,
        name: 'Nelly (short for Chanel)',
        gender: 'Female',
        sponsored: true,
        description: "Big, brave, and super smart! I taught myself to use the pee pad and love figuring things out. I'm food motivated and will be heaps of fun to train.",
        image: '/Nelly.jpg'
    },
    {
        id: 2,
        name: 'Kash',
        gender: 'Male',
        sponsored: true,
        description: "I love zooming around, pouncing on toys, and sneaking in cuddles. I'm super smart and have recently discovered my voice - especially when food is involved!",
        image: '/Kash.jpg'
    },
    {
        id: 3,
        name: 'Rocky',
        gender: 'Male',
        sponsored: true,
        description: "I'm an independent lad who loves playtime with my foster brother. When it's nap time, you'll find me stretched out on the floor, snoozing like a pro.",
        image: '/Rocky.jpg'
    },
    {
        id: 4,
        name: 'Pink Collar',
        gender: 'Female',
        collar: 'Pink',
        sponsored: false,
        description: "I'm a confident explorer who loves adventures with my foster siblings. When the fun's over, I'm all about cuddles - I'm my foster mum's little shadow!",
        image: '/pink.jpg'
    },
    {
        id: 5,
        name: 'Red Collar',
        gender: 'Female',
        collar: 'Red',
        sponsored: false,
        description: "I'm a sweet girl who loves playing with my toys. I'm independent and confident but always looking for a chance to cuddle. Oh, and how cute are my rolls!",
        image: '/Red.jpg'
    },
    {
        id: 6,
        name: 'Mitch',
        gender: 'Male',
        sponsored: true,
        description: "I love my people and you'll often find me sitting at their feet, waiting for affection. I'm a chill guy who loves tasty food, puppy shenanigans, and naps!",
        image: '/Mitch.jpg'
    }
];

export default function FeaturedPets() {
    const [showAll, setShowAll] = useState(false);
    const displayedPets = showAll ? petsData : petsData.slice(0, 3);

    return (
        <section className="relative pt-16 pb-12 lg:pb-16 bg-white overflow-hidden">
            {/* Curved Top with Dog Icon - More Visible */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-teal-700/30 via-teal-600/30 to-teal-700/30">
                <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,0 C480,100 960,100 1440,0 L1440,100 L0,100 Z" fill="white" />
                </svg>
                {/* Dog Icon on Right Side */}
                <div className="absolute top-[60%] right-8 lg:right-16 -translate-y-1/2 z-10">
                    <Image
                        src="/dogs-icon.png"
                        alt="Dogs Icon"
                        width={160}
                        height={160}
                        className="object-contain drop-shadow-lg"
                    />
                </div>
            </div>

            {/* Decorative Background */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-30 -z-10"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-25 -z-10"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <svg className="w-8 h-8 text-teal-600" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                        </svg>
                        <span className="text-teal-600 text-lg font-semibold">Available for Adoption</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 leading-tight mb-6">
                        Want Your Own{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-700 to-orange-500">
                            Special Friend?
                        </span>
                    </h2>
                    <p className="text-lg sm:text-xl text-slate-600 leading-relaxed">
                        Meet our wonderful pets waiting for their forever homes. Each one has a unique personality and so much love to give.
                    </p>
                </div>

                {/* Pet Cards Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
                    {displayedPets.map((pet, index) => (
                        <div
                            key={pet.id}
                            className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-slate-100"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            {/* Pet Image */}
                            <div className="relative h-80 overflow-hidden">
                                <Image
                                    src={pet.image}
                                    alt={pet.name}
                                    width={800}
                                    height={600}
                                    className="object-cover w-full h-full transform group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                                {/* Gender Badge - Top Right */}
                                <div className="absolute top-4 right-4">
                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 ${pet.gender === 'Male'
                                        ? 'bg-gradient-to-r from-blue-500 to-blue-600'
                                        : 'bg-gradient-to-r from-pink-500 to-pink-600'
                                        } text-white text-xs font-bold rounded-full shadow-lg backdrop-blur-sm`}>
                                        {pet.gender === 'Male' ? (
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M9 9c0-1.7 1.3-3 3-3s3 1.3 3 3c0 1.7-1.3 3-3 3s-3-1.3-3-3zm12-5v5h-2V6.4l-3.4 3.4C16.4 11.1 16 12.5 16 14c0 3.3-2.7 6-6 6s-6-2.7-6-6 2.7-6 6-6c1.5 0 2.9.4 4.2 1.2L17.6 6H15V4h6z" />
                                            </svg>
                                        ) : (
                                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M17.5 9.5C17.5 6.5 15 4 12 4S6.5 6.5 6.5 9.5c0 2.3 1.4 4.2 3.3 5v2.3h-2v2h2V21h2v-2.2h2v-2h-2v-2.3c1.9-.8 3.2-2.7 3.2-5z" />
                                            </svg>
                                        )}
                                        {pet.gender}
                                    </span>
                                </div>

                                {/* Name - Bottom */}
                                <div className="absolute bottom-0 left-0 right-0 p-6">
                                    <h3 className="text-2xl font-display font-bold text-white leading-tight">
                                        {pet.name}
                                    </h3>
                                </div>
                            </div>

                            {/* Pet Info - Full Description */}
                            <div className="p-6 bg-gradient-to-br from-slate-50 to-white">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-50 rounded-full flex items-center justify-center">
                                        <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                        </svg>
                                    </div>
                                    <p className="text-slate-600 text-sm leading-relaxed flex-1">
                                        {pet.description}
                                    </p>
                                </div>
                                {pet.collar && (
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border-2 border-slate-200 rounded-full text-xs font-medium text-slate-600">
                                        <span className={`w-2 h-2 rounded-full ${pet.collar === 'Pink' ? 'bg-pink-500' : 'bg-red-500'}`}></span>
                                        {pet.collar} Collar
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Show More/Less Button */}
                <div className="text-center">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className="inline-flex items-center gap-2 py-3 px-6 bg-white hover:bg-teal-50 text-teal-700 font-semibold text-base rounded-full shadow-lg hover:shadow-xl border-2 border-teal-200 hover:border-teal-300 transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                        <span>{showAll ? 'Show Less' : 'Show More Pets'}</span>
                        <svg className={`w-4 h-4 transition-transform ${showAll ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>
    );
}
