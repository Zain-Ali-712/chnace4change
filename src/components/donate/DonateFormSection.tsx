'use client';

import { useState } from 'react';

export default function DonateFormSection() {
    const [donationType, setDonationType] = useState<'monthly' | 'single'>('single');
    const [selectedAmount, setSelectedAmount] = useState<number>(35);
    const [customAmount, setCustomAmount] = useState<string>('');

    const amounts = [15, 35, 75, 100];

    return (
        <section id="donate-form" className="py-24 bg-teal-900 relative overflow-hidden text-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('/pattern-background.jpg')] opacity-10 mix-blend-overlay"></div>
            <div className="absolute top-0 left-0 w-96 h-96 bg-teal-600 rounded-full blur-[100px] opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-[100px] opacity-20"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
                        Make a Donation Today
                    </h2>
                    <p className="text-teal-100 text-lg mb-12 max-w-2xl mx-auto">
                        Choose an amount to donate. Whether it's a one-time gift or a monthly commitment, your support changes lives.
                    </p>

                    <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl">
                        {/* Donation Type Toggle */}
                        <div className="flex gap-4 mb-10 justify-center">
                            <div className="bg-slate-100 p-1.5 rounded-full inline-flex relative w-full max-w-md">
                                <button
                                    onClick={() => setDonationType('monthly')}
                                    className={`flex-1 py-3 px-6 rounded-full font-bold text-lg transition-all duration-300 relative z-10 ${donationType === 'monthly'
                                        ? 'bg-white text-teal-700 shadow-md'
                                        : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    Monthly
                                </button>
                                <button
                                    onClick={() => setDonationType('single')}
                                    className={`flex-1 py-3 px-6 rounded-full font-bold text-lg transition-all duration-300 relative z-10 ${donationType === 'single'
                                        ? 'bg-white text-teal-700 shadow-md'
                                        : 'text-slate-500 hover:text-slate-700'
                                        }`}
                                >
                                    One-time
                                </button>
                            </div>
                        </div>

                        {/* Amount Selection */}
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10">
                            {amounts.map((amount) => (
                                <button
                                    key={amount}
                                    onClick={() => {
                                        setSelectedAmount(amount);
                                        setCustomAmount('');
                                    }}
                                    className={`py-4 px-2 rounded-2xl font-bold text-xl transition-all duration-200 ${selectedAmount === amount && !customAmount
                                        ? 'bg-teal-600 text-white shadow-xl scale-105 ring-4 ring-teal-100'
                                        : 'bg-slate-50 border-2 border-slate-100 text-slate-600 hover:border-teal-300 hover:text-teal-700'
                                        }`}
                                >
                                    £{amount}
                                </button>
                            ))}
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">£</span>
                                <input
                                    type="number"
                                    placeholder="Other"
                                    value={customAmount}
                                    onChange={(e) => {
                                        setCustomAmount(e.target.value);
                                        setSelectedAmount(0);
                                    }}
                                    className={`w-full h-full py-4 pl-8 pr-4 rounded-2xl font-bold text-xl border-2 outline-none transition-all duration-200 ${customAmount
                                        ? 'border-teal-500 ring-4 ring-teal-100 text-teal-700 bg-white'
                                        : 'border-slate-100 bg-slate-50 text-slate-900 focus:border-teal-500 focus:ring-4 focus:ring-teal-100'}`}
                                />
                            </div>
                        </div>

                        {/* Impact Text */}
                        <div className="bg-teal-50 rounded-xl p-6 mb-8 border border-teal-100">
                            <p className="text-slate-700 text-lg">
                                <span className="font-bold text-teal-700 text-xl block sm:inline mb-2 sm:mb-0">£{customAmount || selectedAmount} </span>
                                could help provide {customAmount || selectedAmount > 50 ? 'urgent medical treatment and surgery' : 'nutritious food and warm bedding'} for a rescue dog.
                            </p>
                        </div>

                        {/* Submit Button */}
                        <button className="w-full py-5 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-bold text-xl rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                            Secure Donation
                        </button>

                        <p className="mt-6 text-slate-400 text-sm">
                            Payments are secure and encrypted.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
