import { Phone, Tv } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
    const wa = encodeURIComponent("Hi, I need DTH service");

    return (
        <footer className="bg-slate-900 text-slate-300 pt-8 pb-20 md:pb-6">
            <div className="ctr">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 mb-6">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-1.5 mb-3">
                            <div className="w-7 h-7 bg-gradient-to-br from-primary to-primary-light rounded-lg flex items-center justify-center"><Tv size={14} className="text-white" /></div>
                            <span className="text-[14px] font-extrabold text-white tracking-tight">Ramesh<span className="text-accent">DTH</span></span>
                        </div>
                        <p className="text-[10px] leading-relaxed text-slate-400 mb-3">Professional DTH sales, installation, repair & recharge across Dachepalli and Gurazala Mandals.</p>
                        <div className="flex gap-1.5">
                            <a href="tel:+919666838293" className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"><Phone size={13} /></a>
                            <a href={`https://wa.me/919666838293?text=${wa}`} target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-white/8 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors"><FaWhatsapp size={15} /></a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="text-[11px] font-bold text-white mb-3 uppercase tracking-wider">Quick Links</h4>
                        <ul className="space-y-2">
                            {[{ l: 'Services', h: '#services' }, { l: 'DTH Brands', h: '#brands' }, { l: 'About Us', h: '#about' }, { l: 'Service Areas', h: '#areas' }, { l: 'Contact', h: '#contact' }].map((lk) => (
                                <li key={lk.h}><a href={lk.h} className="text-[10px] text-slate-400 hover:text-accent transition-colors flex items-center gap-1.5"><span className="text-accent text-[7px]">▸</span>{lk.l}</a></li>
                            ))}
                        </ul>
                    </div>

                    {/* Info */}
                    <div>
                        <h4 className="text-[11px] font-bold text-white mb-3 uppercase tracking-wider">Brands We Serve</h4>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                            {['Airtel Digital TV', 'Sun Direct', 'Videocon D2H', 'SITI DTH'].map((b) => (
                                <span key={b} className="text-[9px] bg-white/5 border border-white/10 px-2.5 py-1 rounded-md font-medium text-slate-300">{b}</span>
                            ))}
                        </div>
                        <p className="text-[10px] text-slate-400"><strong className="text-white">Owner:</strong> Kanathavarapu Ramesh</p>
                        <p className="text-[10px] text-slate-400 mt-0.5"><strong className="text-white">Phone:</strong> +91 9666838293</p>
                        <p className="text-[10px] text-slate-400 mt-0.5"><strong className="text-white">Area:</strong> Guntur District, AP</p>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-4 text-center">
                    <p className="text-[9px] text-slate-500">&copy; {new Date().getFullYear()} Ramesh All DTH Services and Sales. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
