'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Menu, X, Tv } from 'lucide-react';

const links = [
    { label: 'Services', href: '#services' },
    { label: 'Brands', href: '#brands' },
    { label: 'About', href: '#about' },
    { label: 'Areas', href: '#areas' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', fn);
        return () => window.removeEventListener('scroll', fn);
    }, []);

    return (
        <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.06)]' : 'bg-transparent'}`}>
            <div className="ctr flex items-center justify-between h-14 md:h-16">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center">
                        <Tv size={16} className="text-white" />
                    </div>
                    <span className={`text-lg font-extrabold tracking-tight transition-colors duration-300 flex items-center gap-1.5 ${scrolled ? 'text-heading' : 'text-white'}`}>
                        Ramesh <span className="text-accent">DTH</span>
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-1">
                    {links.map((l) => (
                        <Link key={l.href} href={l.href} className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${scrolled ? 'text-body hover:text-primary hover:bg-primary/5' : 'text-white/80 hover:text-white hover:bg-white/10'}`}>
                            {l.label}
                        </Link>
                    ))}
                </nav>

                {/* Desktop CTA - STRICTLY HIDDEN ON MOBILE & IPAD TO PREVENT CRAMPING */}
                <div className="hidden lg:flex items-center">
                    <a href="tel:+919666838293" className="btn-primary bg-gradient-to-r from-primary to-primary-light text-white shadow-md shadow-primary/20 text-sm py-2 px-5">
                        <Phone size={14} /> Call Now
                    </a>
                </div>

                {/* Mobile hamburger */}
                <button className={`lg:hidden p-2 flex items-center justify-center rounded-lg transition-colors ${scrolled ? 'text-heading hover:bg-surface' : 'text-white hover:bg-white/10'}`} onClick={() => setOpen(!open)} aria-label="Menu">
                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile dropdown */}
            <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-80' : 'max-h-0'}`}>
                <div className={`${scrolled ? 'bg-white' : 'bg-black/80 backdrop-blur-lg'} px-4 pb-4 pt-2 space-y-1 border-t ${scrolled ? 'border-border-light' : 'border-white/10'}`}>
                    {links.map((l) => (
                        <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={`block px-4 py-3 text-base font-semibold rounded-xl transition-colors ${scrolled ? 'text-body hover:text-primary hover:bg-primary/5' : 'text-white/90 hover:text-white hover:bg-white/10'}`}>
                            {l.label}
                        </Link>
                    ))}
                </div>
            </div>
        </header>
    );
}
