import { Linkedin } from 'lucide-react';
import { LEADERS } from '../lib/data';
import { Reveal } from './Reveal';

export function Leaders({ compact = false }: { compact?: boolean }) {
  return (
    <section className="relative py-16 md:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <Reveal className="text-center mb-12">
          <p className="text-[11px] tracking-[0.32em] uppercase text-cyan">Leadership Team</p>
          <h2 className="mt-3 font-display text-[36px] md:text-[56px] font-extrabold uppercase leading-[0.9]">
            Visionary Leaders. <span className="text-cyan">Driving Excellence.</span>
          </h2>
          <p className="mt-4 mx-auto max-w-2xl text-[15px] text-white/60">
            Meet the passionate minds behind KADS LABS. Our leadership team combines innovation, expertise, and
            dedication to deliver exceptional results.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {LEADERS.map((leader, i) => (
            <Reveal key={leader.name} delay={i * 0.08}>
              <article className="glass overflow-hidden rounded-xl group">
                <div className="relative aspect-[4/4.2] overflow-hidden bg-[#0b1220]">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <span
                    className="absolute top-4 right-4 rounded-full px-3 py-1 text-[10px] tracking-[0.16em] uppercase text-white"
                    style={{ background: leader.accent }}
                  >
                    {leader.badge}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-[22px] font-semibold">{leader.name}</h3>
                  <p className="mt-1 text-[13px] text-white/65">{leader.role}</p>
                  <p className="text-[12px] tracking-[0.12em] uppercase" style={{ color: leader.accent }}>
                    {leader.org}
                  </p>
                  {!compact && (
                    <>
                      <p className="mt-3 text-[13px] text-white/65">{leader.second}</p>
                      <p className="text-[12px] tracking-[0.12em] uppercase text-cyan">{leader.secondOrg}</p>
                      <p className="mt-3 text-[13px] leading-relaxed text-white/55">{leader.bio}</p>
                    </>
                  )}
                  <a
                    href={leader.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${leader.name} on LinkedIn`}
                    className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-cyan/50 text-cyan hover:bg-cyan hover:text-[#03141a] transition-colors"
                  >
                    <Linkedin size={15} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
