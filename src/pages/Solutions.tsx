import { motion } from 'framer-motion';
import { BarChart3, Brain, Code2, Smartphone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageShell } from '../components/PageShell';
import { FilledButton, OutlineButton } from '../components/Buttons';
import { CtaBanner } from '../components/CtaBanner';
import { SOLUTIONS, TECHNOLOGIES } from '../lib/data';

const ICONS = [Code2, Smartphone, Brain, BarChart3];

export function Solutions() {
  return (
    <PageShell>
      <PageHero
        kicker="SOLUTIONS"
        title={
          <>
            BUILD. SMART.
            <br />
            <span className="text-cyan">SCALE.</span>
          </>
        }
        subtitle="End-to-end digital solutions to help your business grow, adapt, and lead in the digital era."
      >
        <div className="flex flex-wrap gap-3">
          <FilledButton to="/contact" arrow>
            START A PROJECT
          </FilledButton>
          <OutlineButton to="/portfolio">OUR WORK</OutlineButton>
        </div>
      </PageHero>

      <section className="pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 space-y-5">
          {SOLUTIONS.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                className="glass rounded-sm p-6 md:p-8 grid grid-cols-1 md:grid-cols-[80px_1fr_1.1fr] gap-6 items-start"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-md border border-cyan/70 text-cyan">
                  <Icon size={24} strokeWidth={1.6} />
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.28em] uppercase text-cyan">0{i + 1} / CAPABILITY</p>
                  <h2 className="mt-2 font-display text-[34px] md:text-[42px] font-bold uppercase leading-none">
                    {item.title}
                  </h2>
                </div>
                <div>
                  <p className="text-[15px] text-white/80">{item.short}</p>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/60">{item.detail}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="relative mb-10 overflow-hidden rounded-sm border border-cyan/20">
            <img
              src="/images/tech-cube.jpg"
              alt="Technology that powers tomorrow"
              className="h-48 md:h-72 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-[#020617]/30 to-transparent" />
            <div className="absolute inset-0 flex items-end p-6 md:p-10">
              <h2 className="font-display text-[36px] md:text-[56px] font-extrabold uppercase leading-[0.9]">
                Technology
                <br />
                <span className="text-cyan">that powers tomorrow</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {TECHNOLOGIES.map((t) => (
              <div key={t.title} className="glass rounded-sm p-6">
                <h3 className="font-display text-[26px] font-bold uppercase">{t.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/65">{t.short}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </PageShell>
  );
}
