'use client';
import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

export default function ServiceAreas() {
    return (
        <section id="areas" className="sec bg-surface">
            <div className="ctr">
                <div className="text-center mb-5 md:mb-8">
                    <p className="sec-label">Where We Serve</p>
                    <h2 className="sec-title">Our Service Areas</h2>
                    <p className="sec-desc max-w-sm mx-auto">Proudly serving households and businesses across these mandals.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-xl mx-auto">
                    {[
                        { name: 'Dachepalli Mandal', grad: 'from-primary to-primary-light', color: 'text-primary' },
                        { name: 'Gurazala Mandal', grad: 'from-accent to-accent-dark', color: 'text-accent-dark' },
                    ].map((area, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                            className="ucard p-4 md:p-5">
                            <div className="flex items-start gap-3">
                                <div className={`w-10 h-10 bg-gradient-to-br ${area.grad} rounded-xl flex items-center justify-center text-white shadow-md shrink-0`}>
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <h3 className="text-[14px] font-bold text-heading mb-0.5">{area.name}</h3>
                                    <p className="text-[10px] text-body leading-relaxed mb-2">All villages & wards covered with doorstep service.</p>
                                    <div className={`flex items-center gap-1 ${area.color} text-[10px] font-semibold`}>
                                        <Navigation size={10} /> Guntur District, AP
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
