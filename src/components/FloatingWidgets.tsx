'use client';
import { useState, useEffect } from 'react';
import { FaWhatsapp, FaArrowUp } from 'react-icons/fa';

export default function FloatingWidgets() {
    const [show, setShow] = useState(false);
    useEffect(() => {
        const fn = () => setShow(window.scrollY > 400);
        window.addEventListener('scroll', fn);
        return () => window.removeEventListener('scroll', fn);
    }, []);

    const wa = encodeURIComponent("Hi, I need DTH service");

    return (
        <>
            {/* WhatsApp – above bottom nav on mobile */}
            <a href={`https://wa.me/919666838293?text=${wa}`} target="_blank" rel="noopener noreferrer"
                className="fixed bottom-[72px] md:bottom-5 right-3 z-40 w-12 h-12 bg-success text-white rounded-full flex items-center justify-center shadow-[0_3px_16px_rgba(34,197,94,0.35)] hover:scale-110 active:scale-95 transition-all"
                aria-label="WhatsApp">
                <FaWhatsapp size={24} />
            </a>

            {/* Scroll to top – above WhatsApp */}
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`fixed bottom-[120px] md:bottom-[72px] right-3 z-40 w-9 h-9 bg-slate-700 text-white rounded-full flex items-center justify-center shadow-md hover:bg-slate-600 active:scale-90 transition-all ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}
                aria-label="Scroll to top">
                <FaArrowUp size={12} />
            </button>
        </>
    );
}
