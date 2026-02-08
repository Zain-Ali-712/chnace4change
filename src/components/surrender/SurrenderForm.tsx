'use client';

import { useState } from 'react';

export default function SurrenderForm({ onClose }: { onClose: () => void }) {
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate submission
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        alert('Application submitted successfully!');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-slate-50 rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 animate-slide-up relative">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/80 rounded-full text-slate-500 hover:text-slate-800 hover:bg-white transition-colors shadow-sm"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>

                <div className="bg-teal-600 px-8 py-6 sticky top-0 z-0">
                    <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        Surrender Application Form
                    </h2>
                    <p className="text-teal-100 mt-2 text-sm">Please answer all questions honestly to help us find the best placement.</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 lg:p-12 space-y-10">
                    {/* Owner Details */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-slate-800 border-b pb-2 border-slate-200 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm">1</span>
                            Owner Details
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">First Name *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Last Name *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Mobile Phone Number *</label>
                                <input type="tel" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address *</label>
                                <input type="email" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Home Address *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                        </div>
                    </div>

                    {/* Dog Details */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-slate-800 border-b pb-2 border-slate-200 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm">2</span>
                            Dog Details
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Name of Dog/Pup *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Age *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Breed *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Size (approx) *</label>
                                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all bg-white">
                                    <option>XS (0-4kg)</option>
                                    <option>Small (5-10kg)</option>
                                    <option>Medium (11-25kg)</option>
                                    <option>Large (26-40kg)</option>
                                    <option>Giant (40kg+)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Gender *</label>
                                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all bg-white">
                                    <option>Male</option>
                                    <option>Female</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Colour *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Why are you rehoming your dog? *</label>
                            <textarea rows={4} required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"></textarea>
                        </div>
                    </div>

                    {/* Health & Behavior */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-slate-800 border-b pb-2 border-slate-200 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm">3</span>
                            Health & Behavior
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Does your dog have any medical conditions or known issues? *</label>
                                <textarea rows={2} required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Is your dog classified as Menacing or Dangerous by the Council? *</label>
                                <div className="flex gap-6">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="dangerous" className="w-5 h-5 text-teal-600 focus:ring-teal-500 border-gray-300" />
                                        <span>Yes</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="radio" name="dangerous" className="w-5 h-5 text-teal-600 focus:ring-teal-500 border-gray-300" defaultChecked />
                                        <span>No</span>
                                    </label>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Has your dog ever bitten a person or another dog? If yes please explain *</label>
                                <textarea rows={3} required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Is the dog safe with cats and other common household pets? *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Does this dog currently live with children? If so what are their ages? *</label>
                                <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all" />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">What is their training like? (e.g. Lead walking, basic commands) *</label>
                                <textarea rows={3} required className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"></textarea>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Does your dog jump fences? *</label>
                                <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all bg-white">
                                    <option>Has never jumped any fence ever</option>
                                    <option>Yes, sometimes</option>
                                    <option>Yes, frequently</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Final Steps */}
                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-slate-800 border-b pb-2 border-slate-200 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-sm">4</span>
                            Final Details
                        </h3>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Are there any other comments you would like to make?</label>
                            <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all"></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Will you be making a donation to us? *</label>
                            <select className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none transition-all bg-white">
                                <option>Yes</option>
                                <option>No</option>
                                <option>Maybe</option>
                            </select>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-slate-100">
                            <label className="flex items-start gap-3 cursor-pointer p-4 rounded-xl bg-slate-50 border border-slate-200 hover:bg-white transition-colors">
                                <input type="checkbox" required className="mt-1 w-5 h-5 text-teal-600 focus:ring-teal-500 border-gray-300 rounded" />
                                <span className="text-sm text-slate-700 font-medium">I will email photos of the dog to support@chance4change.org *</span>
                            </label>

                            <label className="flex items-start gap-3 cursor-pointer p-4 rounded-xl bg-slate-50 border border-slate-200 hover:bg-white transition-colors">
                                <input type="checkbox" required className="mt-1 w-5 h-5 text-teal-600 focus:ring-teal-500 border-gray-300 rounded" />
                                <span className="text-sm text-slate-700 font-medium">I confirm I am the lawful and legal owner of this dog *</span>
                            </label>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 text-white font-bold text-xl rounded-full shadow-lg transition-all duration-300 ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 hover:-translate-y-1 hover:shadow-xl'}`}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                </form>
            </div>
        </div>
    );
}
