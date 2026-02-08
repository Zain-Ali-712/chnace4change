'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function WhyDonate() {
    const [donationType, setDonationType] = useState<'monthly' | 'single'>('single');
    const [selectedAmount, setSelectedAmount] = useState<number>(35);
    const [customAmount, setCustomAmount] = useState<string>('');

    const amounts = [15, 35, 75, 100];

    return (
        <section id="donate-form" className="py-20 bg-white overflow-hidden">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left Side - Donation Form (Compacted) */}
                    <div className="relative order-2 lg:order-1">
                        <div className="bg-slate-50 rounded-[2.5rem] p-6 lg:p-8 shadow-xl border-2 border-slate-100 relative z-10">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full blur-2xl -z-10 opacity-60"></div>

                            <h3 className="text-xl font-bold text-slate-900 mb-5 text-center">
                                Choose your gift amount
                            </h3>

                            {/* Donation Type Toggle - Smaller */}
                            <div className="flex gap-2 w-80 mx-auto mb-6 bg-white p-1 rounded-full shadow-sm border border-slate-200">
                                <button
                                    onClick={() => setDonationType('monthly')}
                                    className={`flex-1 py-2 px-4 rounded-full font-bold text-sm transition-all duration-300 ${donationType === 'monthly'
                                        ? 'bg-orange-500 text-white shadow-md'
                                        : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    Monthly
                                </button>
                                <button
                                    onClick={() => setDonationType('single')}
                                    className={`flex-1 py-2 px-4 rounded-full font-bold text-sm transition-all duration-300 ${donationType === 'single'
                                        ? 'bg-orange-500 text-white shadow-md'
                                        : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    One-time
                                </button>
                            </div>

                            {/* Amount Selection - Compact Grid */}
                            <div className="grid grid-cols-4 gap-2 mb-4">
                                {amounts.map((amount) => (
                                    <button
                                        key={amount}
                                        onClick={() => {
                                            setSelectedAmount(amount);
                                            setCustomAmount('');
                                        }}
                                        className={`py-3 rounded-lg font-bold text-sm transition-all duration-200 ${selectedAmount === amount && !customAmount
                                            ? 'bg-teal-600 text-white shadow-md ring-2 ring-teal-200'
                                            : 'bg-white border border-slate-200 text-slate-600 hover:border-orange-300 hover:text-orange-600'
                                            }`}
                                    >
                                        £{amount}
                                    </button>
                                ))}
                            </div>
                            <div className="mb-6">
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">£</span>
                                    <input
                                        type="number"
                                        placeholder="Other Amount"
                                        value={customAmount}
                                        onChange={(e) => {
                                            setCustomAmount(e.target.value);
                                            setSelectedAmount(0);
                                        }}
                                        className={`w-full py-3 pl-8 pr-4 rounded-lg font-bold text-sm border outline-none transition-all duration-200 ${customAmount
                                            ? 'border-orange-500 ring-2 ring-orange-100 text-orange-700 bg-white'
                                            : 'border-slate-200 bg-white text-slate-900 focus:border-orange-500 focus:ring-2 focus:ring-orange-100'}`}
                                    />
                                </div>
                            </div>

                            {/* Impact Text - Smaller */}
                            <div className="bg-orange-50/50 rounded-xl p-4 mb-6 border border-orange-100/50">
                                <p className="text-slate-700 text-xs leading-relaxed">
                                    <span className="font-bold text-orange-700 block mb-0.5">£{customAmount || selectedAmount} Impact:</span>
                                    Your donation helps provide {customAmount || selectedAmount > 50 ? 'vital veterinary care' : 'food and bedding'} for a dog in need.
                                </p>
                            </div>

                            {/* Submit Button */}
                            <button className="w-full py-3.5 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-bold text-lg rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                                Donate Securely
                            </button>
                        </div>
                    </div>

                    {/* Content Side */}
                    <div className="order-1 lg:order-2 lg:pl-10">
                        <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-800 text-sm font-bold tracking-wide uppercase mb-6">
                            Your Impact
                        </span>
                        <h2 className="text-4xl sm:text-5xl font-display font-bold text-slate-900 mb-6 leading-tight">
                            Why Your Donation <br />
                            <span className="text-teal-600">Matters</span>
                        </h2>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            Chance4Change is entirely funded by the generosity of people like you. We receive no government funding, meaning every rescue, every meal, and every surgery relies on your donations.
                        </p>

                        {/* Cash Images Grid */}
                        <div className="grid grid-cols-2 gap-4 mt-8 mb-8">
                            <div className="relative rounded-2xl overflow-hidden shadow-md rotate-2 hover:rotate-0 transition-transform duration-300 h-40">
                                <Image
                                    src="/Donate-cash.jpg"
                                    alt="Donation Impact"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="relative rounded-2xl overflow-hidden shadow-md -rotate-2 hover:rotate-0 transition-transform duration-300 h-40 translate-y-4">
                                <Image
                                    src="/Donate-cash2.jpg"
                                    alt="Donation Support"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
