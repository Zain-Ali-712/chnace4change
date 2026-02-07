import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
    // In a real app, we'd use usePathname to determine active state.
    // Since this is a single page landing for now, we'll hardcode "Home" as active or use simple logic.
    // For now, let's just style "Home" as active based on the requirement.
    const navItems = [
        { name: 'Home', href: '/', active: true },
        { name: 'Adopt', href: '/adopt', active: false },
        { name: 'Donate', href: '/donate', active: false },
        { name: 'Foster', href: '/foster', active: false },
        { name: 'Surrender', href: '/surrender', active: false },
    ];

    return (
        <header className="bg-white/90 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50 w-full">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                {/* Logo and Title Section */}
                <div className="flex items-center gap-3">
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative w-10 h-10 overflow-hidden rounded-full border border-gray-100 shadow-sm group-hover:shadow-md transition-all">
                            <Image
                                src="/logo.jpg"
                                alt="Chance4Change Logo"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <span className="font-display font-bold text-xl sm:text-2xl text-slate-800 tracking-tight group-hover:text-teal-600 transition-colors">
                            Chance4Change
                        </span>
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center gap-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`relative text-sm font-semibold tracking-wide transition-all duration-300 px-4 py-2 rounded-full ${item.active
                                ? 'text-white bg-teal-600 shadow-md'
                                : 'text-slate-600 hover:text-teal-600 hover:bg-teal-50'
                                }`}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Mobile Menu Button (Placeholder) */}
                <button className="md:hidden p-2 text-slate-500 hover:text-teal-600 transition-transform hover:scale-110">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>
        </header>
    );
}
