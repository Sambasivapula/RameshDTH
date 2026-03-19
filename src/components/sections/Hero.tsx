'use client';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Image from 'next/image';

export default function Hero() {
    const wa = encodeURIComponent("Hi, I need DTH service");

    return (
        <section className="relative w-full h-screen flex items-end md:items-center overflow-hidden">
            {/* Full-screen background image */}
            <Image
                src="/hero-bg.png"
                alt="Family watching TV"
                fill
                className="object-cover w-full h-full"
                priority
                quality={85}
                sizes="100vw"
            />
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5 md:bg-gradient-to-r md:from-black/85 md:via-black/40 md:to-transparent" />

            <div className="ctr relative z-10 pb-20 md:pb-0 md:py-16">
                <div className="max-w-lg">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                        className="inline-flex items-center gap-1.5 bg-accent/20 border border-accent/30 text-accent-light text-[10px] font-bold px-2.5 py-1 rounded-full mb-3 backdrop-blur-sm">
                        <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                        Trusted Service · 10+ Years
                    </motion.div>

                    <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: 0.08 }}
                        className="text-[26px] sm:text-3xl md:text-4xl lg:text-5xl font-black text-white leading-[1.15] mb-2.5 tracking-tight">
                        All <span className="text-accent">DTH Services</span><br />At Your Doorstep
                    </motion.h1>

                    <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.15 }}
                        className="text-[12px] sm:text-[13px] text-slate-300 mb-5 leading-relaxed max-w-sm">
                        Fast Installation • Expert Repair • Instant Recharge<br />Serving Dachepalli & Gurazala Mandals.
                    </motion.p>

                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.22 }}
                        className="flex gap-2.5">
                        <a href="tel:+919666838293" className="btn-primary bg-gradient-to-r from-accent to-accent-dark text-white shadow-lg shadow-accent/25">
                            <Phone size={15} fill="currentColor" /> Call Now
                        </a>
                        <a href={`https://wa.me/919666838293?text=${wa}`} target="_blank" rel="noopener noreferrer"
                            className="btn-primary bg-success text-white shadow-lg shadow-success/25">
                            <FaWhatsapp size={17} /> WhatsApp
                        </a>
                    </motion.div>

                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                        className="flex gap-5 mt-6">
                        {[{ v: '10+', l: 'Years' }, { v: '500+', l: 'Customers' }, { v: '4', l: 'Brands' }].map((s, i) => (
                            <div key={i}>
                                <p className="text-lg font-black text-white">{s.v}</p>
                                <p className="text-[9px] text-slate-400 font-medium">{s.l}</p>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
