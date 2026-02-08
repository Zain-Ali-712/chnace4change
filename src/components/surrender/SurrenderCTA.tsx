'use client';

export default function SurrenderCTA({ onOpenModal }: { onOpenModal: () => void }) {
    return (
        <section className="py-20 bg-teal-900 relative overflow-hidden text-center">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-[url('/pattern-background.jpg')] opacity-10 mix-blend-overlay"></div>
            <div className="absolute top-0 left-0 w-96 h-96 bg-teal-600 rounded-full blur-[100px] opacity-30"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-[100px] opacity-20"></div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-4xl sm:text-5xl font-display font-bold text-white mb-6">
                        Ready to Surrender?
                    </h2>
                    <p className="text-teal-100 text-lg mb-10 leading-relaxed max-w-2xl mx-auto">
                        We understand this is a difficult decision. Please provide as much detail as possible in the application form so we can ensure the best outcome for your dog.
                    </p>

                    <button
                        onClick={onOpenModal}
                        className="inline-flex items-center justify-center px-8 py-5 text-xl font-bold text-teal-900 transition-all duration-300 bg-white rounded-full hover:bg-orange-50 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,165,0,0.5)] hover:-translate-y-1 group"
                    >
                        Fill Surrender Form
                        <svg className="w-6 h-6 ml-3 text-teal-600 group-hover:text-orange-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
                    </button>

                    <p className="mt-6 text-teal-300 text-sm">
                        * All applications are reviewed by our team manually.
                    </p>
                </div>
            </div>
        </section>
    );
}
