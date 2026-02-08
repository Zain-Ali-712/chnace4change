'use client';

import { useState } from 'react';

export default function AdoptionForm({ onClose }: { onClose: () => void }) {
    const [formData, setFormData] = useState({
        interestedPet: '', firstName: '', lastName: '', address: '', city: '', region: '', email: '', phone: '', age: '',
        childrenInfo: '', contactMethod: '', adultsCount: '', homeType: '', fenceDetails: '', fenceHeight: '',
        ownershipStatus: '', daytimeCare: '', nighttimeCare: '', ownedDogBefore: '', currentPets: '', otherAnimals: '',
        surrenderHistory: '', budget: '', dietPlan: '', referralSource: '', comments: '', agreed: false
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: checked }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Application submitted successfully!');
        onClose();
    };

    return (
        <div className="bg-slate-50 rounded-2xl shadow-2xl max-w-3xl w-full mx-auto max-h-[90vh] overflow-y-auto border-2 border-slate-100">
            {/* Header */}
            <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-display font-bold text-slate-800">Adoption Application</h2>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 text-slate-500 rounded-full transition-colors">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-8">
                {/* Interest - Compact */}
                <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                    <label className="block text-sm font-bold text-teal-700 mb-2">Which dog or Pup(s) are you interested in?</label>
                    <input name="interestedPet" value={formData.interestedPet} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-300 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 outline-none transition-all text-sm" placeholder="e.g. Buddy" />
                </div>

                {/* Personal Details - Compact Grid */}
                <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">Personal Info</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <input required name="firstName" placeholder="First Name *" value={formData.firstName} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        <input required name="lastName" placeholder="Last Name *" value={formData.lastName} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        <input required name="email" type="email" placeholder="Email *" value={formData.email} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm sm:col-span-2" />
                        <input required name="phone" placeholder="Phone *" value={formData.phone} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        <input required name="age" type="number" placeholder="Age *" value={formData.age} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        <input required name="address" placeholder="Address *" value={formData.address} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm sm:col-span-2" />
                        <input required name="city" placeholder="City *" value={formData.city} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        <input required name="region" placeholder="Region *" value={formData.region} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        <select name="contactMethod" value={formData.contactMethod} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm sm:col-span-2">
                            <option value="">Preferred Contact Method *</option>
                            <option value="email">Email</option>
                            <option value="phone">Phone Call</option>
                            <option value="text">Text</option>
                        </select>
                    </div>
                </div>

                {/* Household - Compact Grid */}
                <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">Household</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <input name="childrenInfo" placeholder="Children? (Ages) *" value={formData.childrenInfo} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm sm:col-span-2" />
                        <input type="number" name="adultsCount" placeholder="No. of Adults *" value={formData.adultsCount} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        <select name="homeType" value={formData.homeType} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm">
                            <option value="">Home Type *</option>
                            <option value="house_garden">House + Garden</option>
                            <option value="apartment">Apartment</option>
                            <option value="rural">Rural/Farm</option>
                        </select>
                        <select name="ownershipStatus" value={formData.ownershipStatus} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm sm:col-span-2">
                            <option value="">Ownership Status *</option>
                            <option value="own">I Own</option>
                            <option value="rent">I Rent</option>
                        </select>
                        <input name="fenceDetails" placeholder="Fence Details (Materials/Secure Area) *" value={formData.fenceDetails} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm sm:col-span-2" />
                        <select name="fenceHeight" value={formData.fenceHeight} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm sm:col-span-2">
                            <option value="">Fence Height (Lowest Point) *</option>
                            <option value="under_1m">Under 1.1m</option>
                            <option value="1m_1.5m">1.1m - 1.5m</option>
                            <option value="over_1.5m">Over 1.5m</option>
                        </select>
                    </div>
                </div>

                {/* Care - Compact Grid */}
                <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-1">Care & Lifestyle</h3>
                    <div className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                            <input name="daytimeCare" placeholder="Daytime Care Plan *" value={formData.daytimeCare} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                            <input name="nighttimeCare" placeholder="Sleeping Arrangements *" value={formData.nighttimeCare} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                            <select name="ownedDogBefore" value={formData.ownedDogBefore} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm">
                                <option value="">Owned Dog Before? *</option>
                                <option value="yes">Yes</option>
                                <option value="no">No</option>
                            </select>
                            <input name="surrenderHistory" placeholder="Ever Surrendered a Pet? *" value={formData.surrenderHistory} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                            <input name="budget" placeholder="Yearly Budget *" value={formData.budget} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                            <input name="dietPlan" placeholder="Planned Diet *" value={formData.dietPlan} onChange={handleChange} className="px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        </div>
                        <input name="currentPets" placeholder="Current Pets (Desexed?) *" value={formData.currentPets} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                        <input name="otherAnimals" placeholder="Other Animals/Poultry & Containment *" value={formData.otherAnimals} onChange={handleChange} className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm" />
                    </div>
                </div>

                {/* Footer */}
                <div className="pt-4 border-t border-slate-200">
                    <select name="referralSource" value={formData.referralSource} onChange={handleChange} className="w-full px-4 py-2 mb-4 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm">
                        <option value="">Where did you hear about us?</option>
                        <option value="facebook">Facebook</option>
                        <option value="instagram">Instagram</option>
                        <option value="google">Google Search</option>
                        <option value="friend">Recommendation</option>
                        <option value="other">Other</option>
                    </select>
                    <textarea name="comments" placeholder="Any comments?" value={formData.comments} onChange={handleChange} rows={2} className="w-full px-4 py-2 mb-4 rounded-lg border border-slate-300 focus:border-teal-500 outline-none text-sm resize-none" />

                    <div className="flex items-center gap-2 mb-6">
                        <input required type="checkbox" name="agreed" checked={formData.agreed} onChange={handleCheckboxChange} className="w-4 h-4 text-teal-600 rounded" />
                        <label className="text-xs text-slate-500">I agree to the conditions of my application *</label>
                    </div>

                    <button type="submit" className="w-full py-3 bg-teal-600 text-white font-bold rounded-xl shadow-lg hover:bg-teal-700 transition-all text-sm uppercase tracking-wide">
                        Submit Application
                    </button>
                </div>
            </form>
        </div>
    );
}
