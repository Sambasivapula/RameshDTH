'use client';
import { motion } from 'framer-motion';
import { Zap, CreditCard, ShieldCheck, Home } from 'lucide-react';

const reasons = [
    { icon: <ShieldCheck size={18} />, title: "Trusted Local", desc: "Well-known reliable technician in the community." },
    { icon: <Zap size={18} />, title: "Fast Service", desc: "Same-day doorstep service for most requests." },
    { icon: <CreditCard size={18} />, title: "Affordable", desc: "Competitive rates with zero hidden charges." },
    { icon: <Home size={18} />, title: "Multi-Brand", desc: "One expert for Airtel, Sun Direct, D2H & SITI." },
];

export default function WhyChooseUs() {
    return (
        <section className="sec bg-gradient-to-br from-slate-900 via-primary-dark to-slate-900 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 rounded-full blur-[80px] -translate-y-1/3 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3" />

            <div className="ctr relative z-10">
                <div className="text-center mb-5 md:mb-8">
                    <p className="text-[10px] font-bold text-accent uppercase tracking-[0.15em] mb-1">Why Choose Us</p>
                    <h2 className="text-[22px] md:text-[28px] font-extrabold mb-1.5">The Ramesh DTH Advantage</h2>
                    <p className="text-[11px] text-blue-200 max-w-sm mx-auto">Technical expertise combined with genuine care for every customer.</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4">
                    {reasons.map((r, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                            className="bg-white/[0.07] rounded-xl p-3.5 md:p-5 backdrop-blur-sm border border-white/10 hover:bg-white/[0.12] transition-all cursor-default group">
                            <div className="w-9 h-9 bg-gradient-to-br from-accent to-accent-dark rounded-lg flex items-center justify-center mb-2.5 shadow-md shadow-accent/20 group-hover:scale-110 transition-transform">
                                {r.icon}
                            </div>
                            <h3 className="text-[13px] font-bold mb-1">{r.title}</h3>
                            <p className="text-[10px] text-blue-200 leading-relaxed">{r.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
