import { motion } from 'framer-motion';
import { PageHero } from '../components/PageHero';
import { PageShell } from '../components/PageShell';
import { FilledButton, OutlineButton } from '../components/Buttons';
import { Leaders } from '../components/Leaders';
import { CtaBanner } from '../components/CtaBanner';
import { STATS, TEAM, VALUES } from '../lib/data';

export function Company() {
  return (
    <PageShell>
      <PageHero
        kicker="COMPANY"
        title={
          <>
            A LAB FOR
            <br />
            <span className="text-cyan">THE NEXT ERA</span>
          </>
        }
        subtitle="KADS LABS is a technology partner for founders and enterprises who want work that looks inevitable and performs like a machine."
      >
        <div className="flex flex-wrap gap-3">
          <FilledButton to="/contact" arrow>
            WORK WITH US
          </FilledButton>
          <OutlineButton to="/services">OUR CAPABILITIES</OutlineButton>
        </div>
      </PageHero>

      <section className="pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
          <div>
            <div className="relative mb-8 overflow-hidden rounded-sm border border-cyan/20">
              <img
                src="/images/city.jpg"
                alt="KADS LABS — a lab for the next era"
                className="h-56 md:h-72 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
            </div>
            <p className="text-[15px] md:text-[17px] leading-relaxed text-white/75 max-w-2xl">
              We started as a small studio obsessed with the seam between cinematic design and serious engineering.
              Today we ship products, platforms, and growth systems for teams that refuse to look dated — or move
              slowly.
            </p>
            <p className="mt-5 text-[15px] md:text-[17px] leading-relaxed text-white/60 max-w-2xl">
              Our name is a promise: we experiment like a lab, we ship like a studio, and we stay for the scale.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {STATS.map((s) => (
              <div key={s.label} className="glass rounded-sm p-4 text-center">
                <div className="font-display text-[32px] md:text-[40px] font-bold text-cyan leading-none">{s.value}</div>
                <div className="mt-2 text-[11px] tracking-[0.16em] uppercase text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-[40px] md:text-[56px] font-extrabold uppercase leading-[0.9] mb-8">
            How we
            <br />
            <span className="text-cyan">operate</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-sm p-6"
              >
                <div className="text-[11px] tracking-[0.28em] text-cyan">0{i + 1}</div>
                <h3 className="mt-3 font-display text-[28px] font-bold uppercase">{v.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-white/65">{v.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Leaders />

      <section className="pb-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <h2 className="font-display text-[40px] md:text-[56px] font-extrabold uppercase leading-[0.9] mb-8">
            One bench.
            <br />
            <span className="text-cyan">Every craft.</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TEAM.map((t) => (
              <div key={t.role} className="glass rounded-sm p-6 flex items-center justify-between">
                <div>
                  <div className="text-[11px] tracking-[0.24em] uppercase text-cyan">{t.role}</div>
                  <div className="mt-2 text-[16px] text-white">{t.name}</div>
                </div>
                <div className="h-10 w-10 rounded-full border border-cyan/40" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageShell>
  );
}
