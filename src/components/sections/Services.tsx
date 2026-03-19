'use client';
import { motion } from 'framer-motion';
import { Tv, Settings, Wrench, RefreshCcw } from 'lucide-react';

const services = [
    { icon: <Tv size={20} />, title: 'New DTH Connection', desc: 'Choose from Airtel, Sun Direct, D2H or SITI. Same-day activation with the best plans.', grad: 'from-blue-500 to-blue-600' },
    { icon: <Settings size={20} />, title: 'Installation', desc: 'Professional dish alignment, cable routing & set-top box setup for HD quality.', grad: 'from-purple-500 to-purple-600' },
    { icon: <Wrench size={20} />, title: 'Repair & Maintenance', desc: 'Expert fix for signal loss, remote issues, box errors & cable replacements.', grad: 'from-orange-500 to-red-500' },
    { icon: <RefreshCcw size={20} />, title: 'Recharge Assistance', desc: 'Instant recharge, plan upgrades, and add-on channel packs at your doorstep.', grad: 'from-green-500 to-emerald-600' },
];

export default function Services() {
    return (
        <section id="services" className="sec bg-surface">
            <div className="ctr">
                <div className="text-center mb-5 md:mb-8">
                    <p className="sec-label">What We Offer</p>
                    <h2 className="sec-title">Our Premium Services</h2>
                    <p className="sec-desc max-w-md mx-auto">Complete DTH solutions from installation to recharges — all at your doorstep.</p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 md:gap-4">
                    {services.map((s, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-30px" }} transition={{ duration: 0.35, delay: i * 0.06 }}
                            className="ucard p-3.5 md:p-5 group cursor-default">
                            <div className={`w-10 h-10 md:w-11 md:h-11 bg-gradient-to-br ${s.grad} rounded-xl flex items-center justify-center mb-3 text-white shadow-md group-hover:scale-110 transition-transform`}>
                                {s.icon}
                            </div>
                            <h3 className="text-[13px] md:text-[14px] font-bold text-heading mb-1 leading-tight">{s.title}</h3>
                            <p className="text-[11px] md:text-[12px] text-body leading-relaxed">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
