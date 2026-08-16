import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../lib/data';
import { Reveal } from './Reveal';

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="relative py-20 md:py-28">
      <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center mb-10">
          <span className="inline-flex items-center rounded-full border border-cyan/30 px-3 py-1 text-[10px] tracking-[0.28em] uppercase text-cyan">
            FAQ
          </span>
          <h2 className="mt-5 font-display text-[40px] md:text-[56px] font-extrabold uppercase leading-[0.9]">
            Frequently asked <span className="text-cyan">questions</span>
          </h2>
          <p className="mt-4 text-[15px] text-white/60 max-w-xl mx-auto">
            Find answers to common questions about our services, process, and partnership approach.
          </p>
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`glass rounded-md overflow-hidden ${isOpen ? 'border-cyan/40' : ''}`}>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                >
                  <span className="text-[14px] md:text-[15px] font-medium text-white">{item.q}</span>
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${
                      isOpen ? 'border-cyan bg-cyan text-[#03141a]' : 'border-white/20 text-white/70'
                    }`}
                  >
                    <ChevronDown size={14} className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-5 text-[14px] leading-relaxed text-white/65">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
