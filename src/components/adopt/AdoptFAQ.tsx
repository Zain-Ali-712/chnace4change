'use client';

import { useState } from 'react';
import Image from 'next/image';

const faqs = [
    {
        question: "What is the adoption fee?",
        answer: "Our adoption fees vary depending on the age and medical needs of the dog. This fee covers desexing, vaccinations, microchipping, and flea/worm treatments. Please contact us for specific details on a dog you're interested in."
    },
    {
        question: "Do you offer trial periods?",
        answer: "Yes, we often recommend a trial period to ensure the dog is the perfect fit for your home and lifestyle. This helps reduce stress for both the dog and your family."
    },
    {
        question: "Can I adopt if I rent?",
        answer: "Absolutely! We just need written permission from your landlord confirming that dogs are allowed on the property."
    },
    {
        question: "What if the adoption doesn't work out?",
        answer: "If for any reason the adoption doesn't work out, we ask that you return the dog to Chance4Change. We are committed to our dogs for life and will always take them back."
    },
    {
        question: "Are your dogs house trained?",
        answer: "Many of our dogs are in foster care and learning house manners. However, some may need a refresher or patience as they settle into a new environment. We can provide guidance on training."
    }
];

export default function AdoptFAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                    {/* FAQ Content */}
                    <div>
                        <span className="inline-block py-1 px-3 rounded-full bg-teal-100 text-teal-800 text-sm font-bold tracking-wide uppercase mb-4">
                            Common Questions
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-8">
                            Adoption <span className="text-teal-600">FAQ</span>
                        </h2>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={index} className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-300 hover:border-teal-200 hover:shadow-md">
                                    <button
                                        onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                        className="w-full flex items-center justify-between p-6 text-left focus:outline-none bg-white"
                                    >
                                        <span className={`font-bold text-lg ${openIndex === index ? 'text-teal-700' : 'text-slate-800'}`}>
                                            {faq.question}
                                        </span>
                                        <span className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-teal-600' : 'text-slate-400'}`}>
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </span>
                                    </button>
                                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative h-full min-h-[500px] hidden lg:block rounded-[2.5rem] overflow-hidden shadow-2xl">
                        <Image
                            src="/Adopted3.jpg"
                            alt="Happy Dog"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 to-transparent"></div>
                        <div className="absolute bottom-10 left-10 right-10 text-white">
                            <p className="text-2xl font-bold font-display mb-2">"Adopting was the best decision we ever made."</p>
                            <p className="opacity-90">- Sarah & Mark</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
