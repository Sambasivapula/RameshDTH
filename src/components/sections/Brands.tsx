'use client';
import { motion } from 'framer-motion';

const brands = [
    { name: 'Airtel Digital TV', logo: '/logos/airtel_dth_logo.jpg', bg: 'bg-red-50/50', txt: 'text-red-700', tag: 'Premium HD' },
    { name: 'Sun Direct', logo: '/logos/sun_direct_dth_logo.jpg', bg: 'bg-amber-50/50', txt: 'text-amber-700', tag: 'South Best' },
    { name: 'Videocon D2H', logo: '/logos/videocon_dth_logo.webp', bg: 'bg-green-50/50', txt: 'text-green-700', tag: 'Smart TV' },
    { name: 'SITI DTH', logo: '/logos/siti_cable_dth_logo.avif', bg: 'bg-blue-50/50', txt: 'text-blue-700', tag: 'Digital HD' },
];

export default function Brands() {
    return (
        <section id="brands" className="sec bg-white">
            <div className="ctr">
                <div className="text-center mb-6 md:mb-10">
                    <p className="sec-label">Authorized Provider</p>
                    <h2 className="sec-title">DTH Brands We Serve</h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
                    {brands.map((b, i) => (
                        <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.08 }}
                            className={`ucard ${b.bg} p-4 md:p-6 text-center group cursor-default`}>
                            <div className="w-16 h-12 md:w-20 md:h-14 mx-auto mb-3 flex flex-col items-center justify-center group-hover:scale-110 transition-all duration-300">
                                <img src={b.logo} alt={`${b.name} logo`} className="w-full h-full object-contain mix-blend-multiply" loading="lazy" />
                            </div>
                            <h3 className={`font-bold text-[13px] md:text-[14px] ${b.txt} mb-1 leading-tight`}>{b.name}</h3>
                            <p className="text-[10px] md:text-[11px] text-muted font-medium uppercase tracking-wider">{b.tag}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
