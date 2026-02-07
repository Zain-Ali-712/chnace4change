import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
    const footerLinks = {
        quickLinks: [
            { name: 'Adopt', href: '/adopt' },
            { name: 'Foster', href: '/foster' },
            { name: 'Donate', href: '/donate' },
            { name: 'Surrender', href: '/surrender' },
        ],
        resources: [
            { name: 'Newsletter Sign Up', href: '/newsletter' },
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Contact Us', href: '/contact' },
        ]
    };

    const socialLinks = [
        { name: 'Facebook', href: 'https://facebook.com', icon: 'M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z' },
        { name: 'Instagram', href: 'https://instagram.com/chance4change.co.nz', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
        { name: 'Email', href: 'mailto:admin@chance4change.co.nz', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z' },
    ];

    return (
        <footer className="relative bg-gradient-to-br from-teal-900 via-teal-800 to-teal-900 text-white overflow-hidden">
            {/* Curved Top */}
            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-br from-slate-50 via-white to-teal-50">
                <svg className="absolute bottom-0 w-full h-24" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,0 C480,100 960,100 1440,0 L1440,100 L0,100 Z" fill="url(#footerGradient)" />
                    <defs>
                        <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#0f766e" />
                            <stop offset="50%" stopColor="#115e59" />
                            <stop offset="100%" stopColor="#0f766e" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12">
                {/* Main Footer Content */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Logo and Description */}
                    <div className="lg:col-span-2">
                        <Link href="/" className="flex items-center gap-3 mb-6 group">
                            <div className="relative w-12 h-12 overflow-hidden rounded-full border-2 border-white/30 group-hover:border-orange-400 transition-all">
                                <Image
                                    src="/logo.jpg"
                                    alt="Chance4Change Logo"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <span className="font-display font-bold text-2xl text-white">
                                Chance4Change
                            </span>
                        </Link>
                        <p className="text-teal-100 leading-relaxed mb-6 max-w-md">
                            A not-for-profit dog rescue based in Wellington, New Zealand. Join us in making a positive impact in the lives of unwanted, neglected and abused dogs.
                        </p>
                        <div className="space-y-2 text-teal-100">
                            <p className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                                Wellington, New Zealand
                            </p>
                            <p className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                                </svg>
                                +64 27 264 4222
                            </p>
                            <p className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                </svg>
                                admin@chance4change.co.nz
                            </p>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-display font-bold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            {footerLinks.quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-teal-100 hover:text-orange-400 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 bg-teal-400 rounded-full group-hover:bg-orange-400 transition-colors"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h3 className="font-display font-bold text-lg mb-6">Resources</h3>
                        <ul className="space-y-3">
                            {footerLinks.resources.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-teal-100 hover:text-orange-400 transition-colors inline-flex items-center gap-2 group"
                                    >
                                        <span className="w-1 h-1 bg-teal-400 rounded-full group-hover:bg-orange-400 transition-colors"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Social Media Links */}
                <div className="border-t border-teal-700 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-teal-700 hover:bg-orange-500 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110"
                                    aria-label={social.name}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d={social.icon} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                        <p className="text-teal-200 text-sm">
                            © {new Date().getFullYear()} Chance4Change. All rights reserved.
                        </p>
                    </div>
                </div>

                {/* Bank Details */}
                <div className="mt-8 pt-8 border-t border-teal-700 text-center">
                    <p className="text-teal-100 text-sm mb-2">
                        <span className="font-semibold">Bank Account Details:</span> Chance 4 Change Charitable Trust
                    </p>
                    <p className="text-teal-200 text-sm">
                        06-0901-0849714-00
                    </p>
                </div>
            </div>
        </footer>
    );
}
