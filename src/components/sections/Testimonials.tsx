'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
    { name: "Srinivas Rao", loc: "Dachepalli", text: "My Airtel DTH had no signal for days. Ramesh fixed it within an hour. Very fair pricing and genuinely helpful!", rating: 5 },
    { name: "Lakshmi Narayana", loc: "Gurazala", text: "Wanted a new Sun Direct connection. Ramesh explained all plans and did perfect same-day installation.", rating: 5 },
    { name: "Venkatesh Reddy", loc: "Dachepalli", text: "Very professional. He quickly identified a cable issue with my Videocon D2H and replaced it. Highly recommended!", rating: 5 },
    { name: "Padma Devi", loc: "Gurazala", text: "I always call Ramesh for DTH recharges and any issues. Always prompt and charges very reasonably.", rating: 5 },
];

export default function Testimonials() {
    const ref = useRef<HTMLDivElement>(null);
    const [canL, setCanL] = useState(false);
    const [canR, setCanR] = useState(true);

    const check = () => {
        if (!ref.current) return;
        const { scrollLeft, scrollWidth, clientWidth } = ref.current;
        setCanL(scrollLeft > 5);
        setCanR(scrollLeft < scrollWidth - clientWidth - 5);
    };

    const scroll = (d: 'l' | 'r') => {
        if (!ref.current) return;
        const w = ref.current.firstElementChild?.clientWidth || 260;
        ref.current.scrollBy({ left: d === 'l' ? -(w + 10) : w + 10, behavior: 'smooth' });
        setTimeout(check, 350);
    };

    return (
        <section className="sec bg-white overflow-hidden">
            <div className="ctr">
                <div className="flex items-end justify-between mb-4 md:mb-6">
                    <div>
                        <p className="sec-label">Testimonials</p>
                        <h2 className="sec-title">Customer Reviews</h2>
                    </div>
                    <div className="hidden sm:flex gap-1.5">
                        <button onClick={() => scroll('l')} disabled={!canL} className={`w-8 h-8 rounded-full border border-border-light flex items-center justify-center text-body transition-all ${canL ? 'hover:bg-primary hover:text-white hover:border-primary' : 'opacity-25'}`}><ChevronLeft size={16} /></button>
                        <button onClick={() => scroll('r')} disabled={!canR} className={`w-8 h-8 rounded-full border border-border-light flex items-center justify-center text-body transition-all ${canR ? 'hover:bg-primary hover:text-white hover:border-primary' : 'opacity-25'}`}><ChevronRight size={16} /></button>
                    </div>
                </div>
            </div>

            <div ref={ref} onScroll={check} className="flex gap-2.5 overflow-x-auto no-scrollbar snap-x snap-mandatory px-[14px] md:px-0 md:ctr" style={{ scrollPaddingLeft: '14px' }}>
                {reviews.map((r, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                        className="min-w-[250px] sm:min-w-[290px] md:min-w-0 md:flex-1 ucard p-4 md:p-5 snap-start shrink-0 relative">
                        <Quote size={24} className="text-border absolute top-3 right-3" />
                        <div className="flex gap-0.5 mb-3">
                            {[...Array(r.rating)].map((_, j) => <Star key={j} size={11} fill="currentColor" className="text-accent" />)}
                        </div>
                        <p className="text-[11px] text-body leading-relaxed mb-4 italic">&ldquo;{r.text}&rdquo;</p>
                        <div className="flex items-center gap-2.5 mt-auto">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary-light text-white rounded-full flex items-center justify-center font-bold text-[11px] shadow-sm">{r.name.charAt(0)}</div>
                            <div>
                                <h4 className="text-[12px] font-bold text-heading">{r.name}</h4>
                                <p className="text-[9px] text-muted">{r.loc}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
