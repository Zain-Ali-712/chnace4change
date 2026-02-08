'use client';

import Image from 'next/image';
import { useState } from 'react';

export default function JoinTeam() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission
        console.log('Form submitted:', formData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <section className="relative py-12 lg:py-16 bg-gradient-to-br from-slate-50 via-white to-teal-50 overflow-hidden">
            {/* Curved Top with Dog Icon */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-r from-teal-700/30 via-teal-600/30 to-teal-700/30">
                <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,0 C480,100 960,100 1440,0 L1440,100 L0,100 Z" fill="url(#joinTeamGradient)" />
                    <defs>
                        <linearGradient id="joinTeamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#f1f5f9" />
                            <stop offset="50%" stopColor="#ffffff" />
                            <stop offset="100%" stopColor="#ccfbf1" />
                        </linearGradient>
                    </defs>
                </svg>
                {/* Dog Icon1 on Left Side */}
                <div className="absolute top-[80%] left-8 lg:left-16 -translate-y-1/2 z-10">
                    <Image
                        src="/dog-icon1.png"
                        alt="Dogs Icon"
                        width={140}
                        height={140}
                        className="object-contain drop-shadow-lg"
                    />
                </div>
            </div>

            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-teal-100 rounded-full blur-3xl opacity-30 -z-10"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-25 -z-10"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16">
                {/* Centered Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="p-2 bg-gradient-to-br from-teal-100 to-orange-50 rounded-full">
                            <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                            </svg>
                        </div>
                        <span className="text-teal-600 text-lg font-semibold">Volunteer With Us</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-slate-900 leading-tight mb-6">
                        Join Our Team to{' '}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-teal-700 to-orange-500">
                            Support Pets
                        </span>
                    </h2>

                    <p className="text-lg text-slate-600 leading-relaxed">
                        Receive updates on our new arrivals, latest projects, upcoming events, and how you can help us help the pets in our care.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left Column - Team Image */}
                    <div className="relative">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                            <Image
                                src="/Team.jpg"
                                alt="Chance4Change Team"
                                width={1200}
                                height={800}
                                className="object-cover w-full h-[500px]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-teal-900/60 via-transparent to-transparent"></div>

                            {/* Team Badge */}
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-6 shadow-xl">
                                    <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">
                                        Our Amazing Team
                                    </h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        Join a passionate group of pet lovers making a real difference in the lives of rescue animals every day.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-200 rounded-full blur-2xl opacity-60"></div>
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-teal-200 rounded-full blur-2xl opacity-50"></div>
                    </div>

                    {/* Right Column - Form */}
                    <div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Name Fields */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="firstName" className="block text-sm font-semibold text-slate-700 mb-2">
                                        First name
                                    </label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        placeholder="First name"
                                        className="w-full px-5 py-3 rounded-full border-2 border-slate-200 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none transition-all duration-300 text-slate-900 placeholder-slate-400"
                                        required
                                    />
                                </div>
                                <div>
                                    <label htmlFor="lastName" className="block text-sm font-semibold text-slate-700 mb-2">
                                        Last name
                                    </label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        placeholder="Last name"
                                        className="w-full px-5 py-3 rounded-full border-2 border-slate-200 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none transition-all duration-300 text-slate-900 placeholder-slate-400"
                                        required
                                    />
                                </div>
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                                    Email address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your@email.com"
                                    className="w-full px-5 py-3 rounded-full border-2 border-slate-200 focus:border-teal-400 focus:ring-4 focus:ring-teal-100 outline-none transition-all duration-300 text-slate-900 placeholder-slate-400"
                                    required
                                />
                            </div>

                            {/* Privacy Policy */}
                            <p className="text-sm text-slate-500 leading-relaxed">
                                You can unsubscribe at any time from the emails we send you, or by contacting our supporter relations team. Read our{' '}
                                <a href="/privacy" className="text-teal-600 hover:text-orange-500 font-semibold underline transition-colors">
                                    privacy policy
                                </a>{' '}
                                for more.
                            </p>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="w-full py-3 px-6 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-semibold text-base rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                            >
                                Sign Up
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
