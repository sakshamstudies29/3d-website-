import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Brain, Cloud, Code2, Shield, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageShell } from '../components/PageShell';
import { FilledButton, OutlineButton } from '../components/Buttons';
import { CtaBanner } from '../components/CtaBanner';
import { PROCESS, SERVICES } from '../lib/data';

const ICONS = [Code2, Smartphone, Brain, BarChart3, Cloud, Shield];

export function Services() {
  return (
    <PageShell>
      <PageHero
        kicker="WHAT WE DO"
        title={
          <>
            SERVICES THAT
            <br />
            <span className="text-cyan">MOVE THE NEEDLE</span>
          </>
        }
        subtitle="Six tightly integrated practices. One studio that can take a product from first sketch to global scale."
      >
        <div className="flex flex-wrap gap-3">
          <FilledButton to="/contact" arrow>
            START A PROJECT
          </FilledButton>
          <OutlineButton to="/portfolio">SEE THE WORK</OutlineButton>
        </div>
      </PageHero>

      <section className="relative pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[i];
            return (
              <motion.article
                key={service.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group glass rounded-sm p-6 md:p-7 hover:border-cyan/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-cyan/70 text-cyan">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>
                  <span className="font-display text-[28px] text-white/15">0{i + 1}</span>
                </div>
                <h2 className="mt-6 font-display text-[28px] md:text-[32px] font-bold uppercase leading-none">
                  {service.title}
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-white/65">{service.body}</p>
                <ul className="mt-5 space-y-2">
                  {service.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[13px] text-white/75">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-cyan" />
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-[12px] tracking-[0.18em] uppercase text-cyan group-hover:gap-3 transition-all"
                >
                  Talk to us <ArrowUpRight size={14} />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="relative pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <p className="text-[11px] tracking-[0.32em] uppercase text-cyan mb-3">HOW WE WORK</p>
          <h2 className="font-display text-[40px] md:text-[56px] font-extrabold uppercase leading-[0.9]">
            A process built
            <br />
            <span className="text-cyan">for momentum</span>
          </h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS.map((step) => (
              <div key={step.n} className="glass rounded-sm p-5">
                <div className="font-display text-[28px] text-cyan">{step.n}</div>
                <h3 className="mt-3 text-[15px] tracking-[0.16em] uppercase font-semibold">{step.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-white/65">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBanner />
    </PageShell>
  );
}
