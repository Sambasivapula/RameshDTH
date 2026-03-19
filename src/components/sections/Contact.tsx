'use client';
import { Phone, MapPin, Send } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
    const wa = encodeURIComponent("Hi, I need DTH service");

    return (
        <section id="contact" className="sec bg-surface pb-24 md:pb-10">
            <div className="ctr">
                <div className="text-center mb-5 md:mb-8">
                    <p className="sec-label">Get In Touch</p>
                    <h2 className="sec-title">Contact Us Today</h2>
                    <p className="sec-desc max-w-sm mx-auto">Have a DTH issue or need a new connection? We will be at your doorstep.</p>
                </div>

                <div className="max-w-3xl mx-auto ucard overflow-hidden !shadow-xl !border-0">
                    <div className="flex flex-col md:flex-row">
                        {/* Info Panel */}
                        <div className="bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white p-5 md:p-7 md:w-5/12 relative overflow-hidden">
                            <div className="absolute -bottom-12 -right-12 w-36 h-36 bg-white/5 rounded-full" />
                            <div className="absolute -top-8 -left-8 w-24 h-24 bg-white/5 rounded-full" />

                            <div className="relative z-10">
                                <h3 className="text-[15px] font-bold mb-0.5">Quick Contact</h3>
                                <p className="text-blue-200 text-[10px] mb-5">We respond within minutes!</p>

                                <div className="space-y-4">
                                    <a href="tel:+919666838293" className="flex items-center gap-2.5 group">
                                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-white/20 transition-colors shrink-0"><Phone size={14} /></div>
                                        <div>
                                            <p className="text-[8px] text-blue-200 uppercase tracking-wider font-semibold">Call Us</p>
                                            <p className="text-[13px] font-bold group-hover:text-accent transition-colors">+91 9666838293</p>
                                        </div>
                                    </a>
                                    <a href={`https://wa.me/919666838293?text=${wa}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 group">
                                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center group-hover:bg-green-500/30 transition-colors shrink-0"><FaWhatsapp size={16} /></div>
                                        <div>
                                            <p className="text-[8px] text-blue-200 uppercase tracking-wider font-semibold">WhatsApp</p>
                                            <p className="text-[13px] font-bold group-hover:text-green-300 transition-colors">+91 9666838293</p>
                                        </div>
                                    </a>
                                    <div className="flex items-center gap-2.5">
                                        <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center shrink-0"><MapPin size={14} /></div>
                                        <div>
                                            <p className="text-[8px] text-blue-200 uppercase tracking-wider font-semibold">Location</p>
                                            <p className="text-[13px] font-bold">Dachepalli & Gurazala</p>
                                            <p className="text-[9px] text-blue-200">Guntur Dist, AP</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 pt-4 border-t border-white/10">
                                    <p className="text-[8px] text-blue-200 uppercase tracking-wider font-semibold mb-0.5">Owner & Technician</p>
                                    <p className="text-[13px] font-bold">Kanathavarapu Ramesh</p>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="p-5 md:p-7 md:w-7/12">
                            <h3 className="text-[15px] font-bold text-heading mb-0.5">Send a Message</h3>
                            <p className="text-[10px] text-muted mb-4">We will get back to you quickly.</p>
                            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    <div>
                                        <label className="text-[10px] font-semibold text-body mb-1 block">Your Name</label>
                                        <input type="text" className="w-full px-3 py-2.5 rounded-lg bg-surface border border-border text-[12px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="Enter name" />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-semibold text-body mb-1 block">Phone Number</label>
                                        <input type="tel" className="w-full px-3 py-2.5 rounded-lg bg-surface border border-border text-[12px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="+91 00000 00000" />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-body mb-1 block">DTH Operator</label>
                                    <select className="w-full px-3 py-2.5 rounded-lg bg-surface border border-border text-[12px] text-body focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all">
                                        <option>Select Operator</option>
                                        <option>Airtel Digital TV</option>
                                        <option>Sun Direct</option>
                                        <option>Videocon D2H</option>
                                        <option>SITI DTH</option>
                                        <option>Other / Need New</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[10px] font-semibold text-body mb-1 block">Message</label>
                                    <textarea rows={3} className="w-full px-3 py-2.5 rounded-lg bg-surface border border-border text-[12px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none" placeholder="Describe your issue..." />
                                </div>
                                <button type="submit" className="w-full btn-primary bg-gradient-to-r from-accent to-accent-dark text-white shadow-md shadow-accent/15 py-3 group">
                                    Send Message <Send size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
