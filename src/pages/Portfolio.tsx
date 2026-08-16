import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { PageShell } from '../components/PageShell';
import { CtaBanner } from '../components/CtaBanner';
import { PROJECTS } from '../lib/data';

const FILTERS = ['ALL', 'WEB', 'MOBILE', 'AI', 'CLOUD', 'SECURITY', 'MARKETING'] as const;

export function Portfolio() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('ALL');
  const items = useMemo(
    () => (filter === 'ALL' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <PageShell>
      <PageHero
        kicker="SELECTED WORK"
        title={
          <>
            SIGNALS FROM
            <br />
            <span className="text-cyan">THE LAB</span>
          </>
        }
        subtitle="A sample of platforms, products, and growth systems we have designed, engineered, and launched."
      />

      <section className="pb-6">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`glow-btn rounded-full border px-4 py-1.5 text-[11px] tracking-[0.18em] uppercase ${
                filter === f
                  ? 'border-cyan bg-cyan text-[#03141a]'
                  : 'border-white/20 text-white/80 hover:border-cyan hover:text-cyan'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-5">
          {items.map((project, i) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="group relative overflow-hidden glass rounded-sm min-h-[320px] md:min-h-[380px] flex flex-col justify-end"
            >
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700"
              />
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/55 to-transparent`} />
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl opacity-30"
                style={{ background: project.glow }}
              />
              <div className="relative p-6 md:p-8">
                <div className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-white/60">
                  <span>{project.tag}</span>
                  <span>{project.year}</span>
                </div>
                <h2 className="mt-4 font-display text-[36px] md:text-[46px] font-extrabold uppercase leading-[0.88]">
                  {project.title}
                </h2>
              </div>
              <div className="relative flex items-end justify-between gap-4 px-6 md:px-8 pb-6 md:pb-8">
                <p className="max-w-sm text-[14px] leading-relaxed text-white/70">{project.summary}</p>
                <Link
                  to="/contact"
                  className="shrink-0 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cyan text-cyan group-hover:bg-cyan group-hover:text-[#03141a] transition-colors"
                  aria-label={`Discuss ${project.title}`}
                >
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
      <CtaBanner />
    </PageShell>
  );
}
