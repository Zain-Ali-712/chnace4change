'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function Mission() {
    const [donationType, setDonationType] = useState<'monthly' | 'single'>('single');
    const [selectedAmount, setSelectedAmount] = useState<number>(35);
    const [customAmount, setCustomAmount] = useState<string>('');

    const amounts = [29, 35, 59];

    return (
        <section className="relative py-12 lg:py-16 bg-gradient-to-br from-teal-50 via-white to-slate-50 overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-40 -z-10"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-20 -z-10"></div>
            {/* Curved Top with Dog Icon */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-teal-400/30 via-teal-500/30 to-teal-600/30">
                <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,0 C480,100 960,100 1440,0 L1440,100 L0,100 Z" fill="url(#missionGradient)" />
                    <defs>
                        <linearGradient id="missionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ccfbf1" />
                            <stop offset="50%" stopColor="#ffffff" />
                            <stop offset="100%" stopColor="#f1f5f9" />
                        </linearGradient>
                    </defs>
                </svg>
                {/* Dog Icon2 on Right Side */}
                <div className="absolute top-[70%] right-8 lg:right-16 -translate-y-1/2 z-10">
                    <Image
                        src="/dog-icon2.png"
                        alt="Dogs Icon"
                        width={180}
                        height={180}
                        className="object-contain drop-shadow-lg"
                    />
                </div>
            </div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Top Section - Centered Mission Statement */}
                <div className="text-center max-w-4xl mx-auto mb-16">
                    <span className="inline-block py-2 px-4 rounded-full bg-teal-100 text-teal-800 text-sm font-semibold tracking-wide uppercase mb-6 shadow-sm">
                        Our Mission
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 leading-tight mb-6">
                        HELPING RESCUE DOGS FIND THEIR{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-700 to-orange-500">
                            FOREVER HOMES
                        </span>
                    </h2>
                    <p className="text-lg sm:text-xl text-slate-600 leading-relaxed max-w-3xl mx-auto">
                        Every donation helps us provide essential care, shelter, and love to abandoned dogs.
                        Your support makes a real difference in giving these wonderful animals a second chance at happiness.
                    </p>
                </div>

                {/* Bottom Section - Two Columns */}
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                    {/* Left Column - Donation Options */}
                    <div className="relative">
                        {/* Decorative Element */}
                        <div className="absolute -top-6 -left-6 w-24 h-24 bg-teal-200 rounded-full blur-2xl opacity-50"></div>
                        <div className="absolute -bottom-6 -right-6 w-20 h-20 bg-orange-200 rounded-full blur-2xl opacity-40"></div>

                        <div className="relative bg-white p-8 rounded-3xl shadow-2xl border-2 border-teal-100 hover:border-orange-200 transition-colors duration-300">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-gradient-to-br from-teal-100 to-orange-50 rounded-full">
                                    <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                                    </svg>
                                </div>
                                <h3 className="text-2xl font-display font-bold text-slate-900">
                                    Make a Difference
                                </h3>
                            </div>

                            <p className="text-slate-600 mb-8 leading-relaxed">
                                Your gift will make sure vulnerable older pets like Norman get the support they need, no matter what it takes.
                            </p>

                            {/* Donation Type Toggle */}
                            <div className="flex gap-2 mb-6 bg-teal-50 p-1 rounded-full">
                                <button
                                    onClick={() => setDonationType('monthly')}
                                    className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all duration-300 ${donationType === 'monthly'
                                        ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg'
                                        : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                >
                                    Monthly
                                </button>
                                <button
                                    onClick={() => setDonationType('single')}
                                    className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all duration-300 ${donationType === 'single'
                                        ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg'
                                        : 'text-slate-600 hover:text-slate-900'
                                        }`}
                                >
                                    One-time
                                </button>
                            </div>

                            {/* Amount Selection */}
                            <div className="grid grid-cols-4 gap-3 mb-6">
                                {amounts.map((amount) => (
                                    <button
                                        key={amount}
                                        onClick={() => {
                                            setSelectedAmount(amount);
                                            setCustomAmount('');
                                        }}
                                        className={`py-4 px-4 rounded-xl font-bold text-lg transition-all duration-300 ${selectedAmount === amount && !customAmount
                                            ? 'bg-gradient-to-br from-teal-500 to-teal-600 text-white shadow-lg scale-105 ring-2 ring-teal-200'
                                            : 'bg-teal-50 border-2 border-teal-100 text-teal-700 hover:border-teal-300 hover:scale-105 hover:shadow-md'
                                            }`}
                                    >
                                        £{amount}
                                    </button>
                                ))}
                                <input
                                    type="text"
                                    placeholder="Other"
                                    value={customAmount}
                                    onChange={(e) => {
                                        setCustomAmount(e.target.value);
                                        setSelectedAmount(0);
                                    }}
                                    className="py-4 px-4 rounded-xl font-bold text-lg text-center bg-teal-50 border-2 border-teal-100 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all text-teal-700 placeholder:text-teal-400"
                                />
                            </div>

                            <div className="bg-gradient-to-r from-teal-50 to-teal-100 p-4 rounded-xl mb-6">
                                <p className="text-sm text-slate-700">
                                    <span className="font-bold text-teal-700 text-lg">£{customAmount || selectedAmount}</span> could provide essentials for an older pet – a comfy bed, toys, and loving care.
                                </p>
                            </div>

                            {/* Donate Button */}
                            <button className="w-full py-4 px-8 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-bold text-lg rounded-full shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                                <span className="relative z-10">Donate Now</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                            </button>
                        </div>
                    </div>

                    {/* Right Column - Dog Images Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Large Image */}
                        <div className="col-span-2 relative rounded-3xl overflow-hidden shadow-xl group">
                            <Image
                                src="/kiri1.jpg"
                                alt="Dog needing help"
                                width={800}
                                height={500}
                                className="object-cover w-full h-80 transform group-hover:scale-110 transition duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 text-white">
                                <div className="inline-block px-3 py-1 bg-teal-500 rounded-full text-xs font-bold uppercase mb-2">
                                    Featured
                                </div>
                                <p className="text-2xl font-bold">Meet Kiri</p>
                                <p className="text-sm opacity-90">Waiting for a loving home</p>
                            </div>
                        </div>

                        {/* Small Images */}
                        <div className="relative rounded-2xl overflow-hidden shadow-lg group">
                            <Image
                                src="/kiri.jpg"
                                alt="Rescue dog"
                                width={400}
                                height={300}
                                className="object-cover w-full h-48 transform group-hover:scale-110 transition duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent"></div>
                        </div>

                        <div className="relative rounded-2xl overflow-hidden shadow-lg group">
                            <Image
                                src="/kiri2.jpg"
                                alt="Happy rescue dog"
                                width={400}
                                height={300}
                                className="object-cover w-full h-48 transform group-hover:scale-110 transition duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
