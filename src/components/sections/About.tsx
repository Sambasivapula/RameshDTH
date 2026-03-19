'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
    return (
        <section id="about" className="sec bg-white">
            <div className="ctr">
                <div className="flex flex-col lg:flex-row gap-8 md:gap-14 items-center">
                    {/* Visual Profile Image */}
                    <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="w-full lg:w-5/12 shrink-0">
                        <div className="relative max-w-[280px] md:max-w-[340px] mx-auto lg:max-w-none">
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative border border-border">
                                <Image
                                    src="/owner.jpg"
                                    alt="Kanathavarapu Ramesh - Ramesh DTH Services"
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Floating Stat Badge */}
                            <div className="absolute -bottom-5 -right-5 md:-right-8 bg-white p-3 md:p-4 rounded-2xl shadow-xl border border-border-light flex gap-4">
                                <div className="text-center">
                                    <p className="text-xl md:text-2xl font-black text-primary">10+</p>
                                    <p className="text-[9px] md:text-[10px] text-body uppercase tracking-wider font-bold">Years<br />Exp.</p>
                                </div>
                                <div className="w-px bg-border-light self-stretch" />
                                <div className="text-center">
                                    <p className="text-xl md:text-2xl font-black text-accent">500+</p>
                                    <p className="text-[9px] md:text-[10px] text-body uppercase tracking-wider font-bold">Happy<br />Customers</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Content */}
                    <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="flex-1 mt-8 lg:mt-0">
                        <p className="sec-label">About Us</p>
                        <h2 className="sec-title mb-4">Meet Kanathavarapu Ramesh</h2>
                        <p className="text-[14px] md:text-[15px] text-body mb-4 leading-relaxed">
                            I am the founder and lead technician at Ramesh All DTH Services and Sales. With over a decade of hands-on experience in satellite TV technology, my mission is to deliver seamless home entertainment to every family.
                        </p>
                        <p className="text-[13px] md:text-[14px] text-body mb-6 leading-relaxed">
                            We prioritize rapid response, use only genuine parts, and maintain transparent pricing. Our dedication to honest, reliable service makes us the go-to DTH expert across Dachepalli and Gurazala.
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {['Certified Local Expert', 'Transparent Pricing', 'Same-Day Service', 'Genuine Spare Parts'].map((item, i) => (
                                <div key={i} className="flex items-center gap-2.5 bg-surface rounded-xl px-4 py-3 border border-border/50">
                                    <CheckCircle2 className="text-accent shrink-0" size={16} />
                                    <span className="text-[13px] font-semibold text-heading">{item}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
