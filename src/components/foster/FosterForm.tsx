'use client';

import { useState } from 'react';

export default function FosterForm({ onClose }: { onClose: () => void }) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        region: '',
        age: '',
        hasChildren: 'no',
        childrenAges: '',
        adultsCount: '',
        contactMethod: 'email',
        propertyType: 'own',
        fenceType: '',
        fenceHeight: '',
        dogAloneTime: '',
        sleepingLocation: '',
        hasOwnedDog: 'no',
        otherPets: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Foster Application Submitted:', formData);
        // Here you would typically send data to backend
        alert('Application submitted successfully!');
        onClose();
    };

    return (
        <div className="bg-gradient-to-br from-white to-teal-50 rounded-3xl shadow-2xl p-6 sm:p-10 max-w-4xl w-full mx-auto max-h-[90vh] overflow-y-auto border-4 border-white ring-1 ring-slate-100">
            <div className="flex justify-between items-center mb-8 border-b border-teal-100 pb-6">
                <div>
                    <h2 className="text-3xl sm:text-4xl font-display font-bold text-teal-800">Foster Application</h2>
                    <p className="text-teal-600 mt-2 font-medium">Help us find the perfect match for your home 🐾</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-teal-100 text-teal-600 rounded-full transition-colors group">
                    <svg className="w-8 h-8 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
                {/* Personal Details */}
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="flex items-center gap-3 text-xl font-bold text-teal-700 mb-6 pb-2 border-b border-slate-100">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-teal-100 text-teal-600 text-sm">1</span>
                        Personal Details
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">First Name <span className="text-orange-500">*</span></label>
                            <input required name="firstName" value={formData.firstName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all placeholder-slate-400" placeholder="Jane" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Last Name <span className="text-orange-500">*</span></label>
                            <input required name="lastName" value={formData.lastName} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all placeholder-slate-400" placeholder="Doe" />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address <span className="text-orange-500">*</span></label>
                            <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all placeholder-slate-400" placeholder="jane@example.com" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number <span className="text-orange-500">*</span></label>
                            <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all placeholder-slate-400" placeholder="(555) 123-4567" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Age <span className="text-orange-500">*</span></label>
                            <input required type="number" name="age" value={formData.age} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all placeholder-slate-400" placeholder="e.g. 28" />
                        </div>
                        <div className="sm:col-span-2 grid sm:grid-cols-3 gap-4">
                            <div className="sm:col-span-3">
                                <label className="block text-sm font-bold text-slate-700 mb-2">Address <span className="text-orange-500">*</span></label>
                                <input required name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all placeholder-slate-400" placeholder="123 Foster Lane" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">City <span className="text-orange-500">*</span></label>
                                <input required name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all placeholder-slate-400" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Region <span className="text-orange-500">*</span></label>
                                <input required name="region" value={formData.region} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all placeholder-slate-400" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Contact Method <span className="text-orange-500">*</span></label>
                                <select name="contactMethod" value={formData.contactMethod} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all cursor-pointer">
                                    <option value="email">Email</option>
                                    <option value="phone">Phone Call</option>
                                    <option value="text">Text Message</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Household Info */}
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="flex items-center gap-3 text-xl font-bold text-teal-700 mb-6 pb-2 border-b border-slate-100">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-teal-100 text-teal-600 text-sm">2</span>
                        Household Information
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Adults in Household <span className="text-orange-500">*</span></label>
                            <input required type="number" name="adultsCount" value={formData.adultsCount} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Children in House? <span className="text-orange-500">*</span></label>
                            <select name="hasChildren" value={formData.hasChildren} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all cursor-pointer">
                                <option value="no">No</option>
                                <option value="yes">Yes</option>
                            </select>
                        </div>
                        {formData.hasChildren === 'yes' && (
                            <div className="sm:col-span-2 bg-orange-50 p-4 rounded-xl border border-orange-100">
                                <label className="block text-sm font-bold text-orange-800 mb-2">Children's Ages <span className="text-orange-500">*</span></label>
                                <input required name="childrenAges" value={formData.childrenAges} onChange={handleChange} placeholder="e.g. 5, 8, 12" className="w-full px-4 py-3 rounded-xl bg-white border border-orange-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all" />
                            </div>
                        )}
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Property Type <span className="text-orange-500">*</span></label>
                            <select name="propertyType" value={formData.propertyType} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all cursor-pointer">
                                <option value="own">Own</option>
                                <option value="rent">Rent</option>
                            </select>
                        </div>
                    </div>
                </section>

                {/* Pet Care & Environment */}
                <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <h3 className="flex items-center gap-3 text-xl font-bold text-teal-700 mb-6 pb-2 border-b border-slate-100">
                        <span className="flex items-center justify-center w-8 h-8 rounded-full bg-teal-100 text-teal-600 text-sm">3</span>
                        Pet Care & Environment
                    </h3>
                    <div className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Fencing Type/Materials <span className="text-orange-500">*</span></label>
                                <input required name="fenceType" value={formData.fenceType} onChange={handleChange} placeholder="e.g. Wooden, Fully Fenced" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Fence Height <span className="text-orange-500">*</span></label>
                                <select name="fenceHeight" value={formData.fenceHeight} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all cursor-pointer">
                                    <option value="">Select Height</option>
                                    <option value="under_1m">Under 1.1m</option>
                                    <option value="1m_1.5m">1.1m - 1.5m</option>
                                    <option value="over_1.5m">Over 1.5m</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Hours dog will be alone daily? <span className="text-orange-500">*</span></label>
                            <input required name="dogAloneTime" value={formData.dogAloneTime} onChange={handleChange} placeholder="e.g. 4 hours, kept inside" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all" />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Where will the dog sleep? <span className="text-orange-500">*</span></label>
                            <input required name="sleepingLocation" value={formData.sleepingLocation} onChange={handleChange} placeholder="e.g. In the laundry, in my bedroom" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all" />
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Start Date Avaliability <span className="text-orange-500">*</span></label>
                                <input required type="date" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all" />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-2">Owned a dog before? <span className="text-orange-500">*</span></label>
                                <select name="hasOwnedDog" value={formData.hasOwnedDog} onChange={handleChange} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all cursor-pointer">
                                    <option value="yes">Yes</option>
                                    <option value="no">No</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Other pets (details & desexed status) <span className="text-orange-500">*</span></label>
                            <textarea required name="otherPets" value={formData.otherPets} onChange={handleChange} rows={3} placeholder="e.g. 1 cat (desexed), 1 female dog (desexed)" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none transition-all resize-none"></textarea>
                        </div>
                    </div>
                </section>

                <div className="pt-6 border-t border-teal-100">
                    <button type="submit" className="w-full py-4 bg-gradient-to-r from-teal-600 via-teal-500 to-orange-500 hover:from-teal-700 hover:to-orange-600 text-white font-bold text-xl rounded-full shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                        Submit Application
                    </button>
                    <p className="text-center text-slate-400 text-sm mt-4">We'll get back to you within 2-3 business days.</p>
                </div>
            </form>
        </div>
    );
}
