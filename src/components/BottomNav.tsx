'use client';
import { useEffect, useState } from 'react';
import { Home, Wrench, Info, MapPin, Phone } from 'lucide-react';

const tabs = [
    { label: 'Home', href: '#', icon: <Home size={18} /> },
    { label: 'Services', href: '#services', icon: <Wrench size={18} /> },
    { label: 'About', href: '#about', icon: <Info size={18} /> },
    { label: 'Areas', href: '#areas', icon: <MapPin size={18} /> },
    { label: 'Contact', href: '#contact', icon: <Phone size={18} /> },
];

export default function BottomNav() {
    const [active, setActive] = useState('#');

    useEffect(() => {
        const sections = tabs.map(t => t.href === '#' ? null : document.querySelector(t.href)).filter(Boolean) as HTMLElement[];

        const onScroll = () => {
            const scrollY = window.scrollY + 100;
            let current = '#';
            for (const sec of sections) {
                if (sec.offsetTop <= scrollY) {
                    current = `#${sec.id}`;
                }
            }
            if (window.scrollY < 200) current = '#';
            setActive(current);
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleClick = (href: string) => {
        setActive(href);
        if (href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-border-light shadow-[0_-2px_12px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-around h-14 px-1">
                {tabs.map((tab) => {
                    const isActive = active === tab.href;
                    return (
                        <button
                            key={tab.href}
                            onClick={() => handleClick(tab.href)}
                            className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg transition-colors ${isActive ? 'text-primary' : 'text-muted hover:text-body'}`}
                        >
                            {tab.icon}
                            <span className={`text-[9px] font-semibold ${isActive ? 'text-primary' : 'text-muted'}`}>{tab.label}</span>
                        </button>
                    );
                })}
            </div>
        </nav>
    );
}
