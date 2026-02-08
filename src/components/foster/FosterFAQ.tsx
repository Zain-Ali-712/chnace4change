'use client';

import { useState } from 'react';
import Image from 'next/image';

const faqs = [
    {
        question: "How long do I need to foster for?",
        answer: "Foster periods vary depending on the pet's needs. It can range from a few weeks for puppies to several months for adult dogs recovering from surgery or behavioural issues. We'll discuss expected timeframes with you before placement."
    },
    {
        question: "Do I need to be home all day?",
        answer: "Not necessarily! While some pets require more company (like puppies), many adult dogs are fine being left for reasonable periods (4-6 hours). We match pets to your lifestyle and schedule."
    },
    {
        question: "Who pays for food and vet bills?",
        answer: "We cover 100% of the costs! Chance4Change provides all food, bedding, toys, and covers all veterinary expenses. You simply provide the love, care, and supportive home."
    },
    {
        question: "Can I adopt my foster dog?",
        answer: "Yes, 'foster fails' happen! Foster carers often have the first option to adopt. However, the goal of fostering is usually to prepare them for their forever home so you can save another life."
    },
    {
        question: "What if the dog doesn't get along with my pets?",
        answer: "We carefully slow-introduce pets and offer guidance. If it's truly not a match, we will move the foster dog to another carer. Your resident pets' safety and happiness are a priority."
    }
];

export default function FosterFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="relative py-16 lg:py-24 bg-slate-50 overflow-hidden">
            {/* Decorative Background */}
            <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                <div className="absolute top-20 right-0 w-96 h-96 bg-teal-100 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-100 rounded-full blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* Left Column - Image */}
                    <div className="relative order-2 lg:order-1">
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                            <Image
                                src="/Whisky(foster).jpg"
                                alt="Happy Foster Dog"
                                width={800}
                                height={800}
                                className="object-cover w-full h-[600px]"
                            />
                            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/70 to-transparent">
                                <p className="text-white text-xl font-medium italic">"Fostering changed my life. Seeing them go to their forever home is bittersweet but so worth it."</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - FAQs */}
                    <div className="order-1 lg:order-2">
                        <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-800 text-sm font-bold tracking-wide uppercase mb-6">
                            Common Questions
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-10">
                            Fostering <span className="text-teal-600">FAQ</span>
                        </h2>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div
                                    key={index}
                                    className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === index ? 'border-teal-200 shadow-md ring-2 ring-teal-50' : 'border-slate-100 shadow-sm hover:border-teal-100'}`}
                                >
                                    <button
                                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                        className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                                    >
                                        <span className={`text-lg font-bold ${openIndex === index ? 'text-teal-700' : 'text-slate-800'}`}>
                                            {faq.question}
                                        </span>
                                        <span className={`flex-shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${openIndex === index ? 'bg-teal-100 text-teal-600' : 'bg-slate-100 text-slate-400'}`}>
                                            <svg
                                                className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                            </svg>
                                        </span>
                                    </button>

                                    <div
                                        className={`transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
                                    >
                                        <div className="p-5 pt-0 text-slate-600 leading-relaxed border-t border-slate-50 mt-2">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
