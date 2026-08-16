import type { ReactNode } from 'react';

type PageHeroProps = {
  kicker?: string;
  title: ReactNode;
  subtitle: string;
  children?: ReactNode;
};

export function PageHero({ kicker, title, subtitle, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-14 md:pb-20">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[280px] w-[280px] rounded-full bg-cyan/5 blur-[90px]" />
      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {kicker && (
          <p className="mb-4 flex items-center gap-3 text-[11px] tracking-[0.32em] uppercase text-cyan">
            <span className="inline-block h-2 w-2 bg-cyan" />
            {kicker}
          </p>
        )}
        <h1 className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.02em] text-[48px] sm:text-[68px] md:text-[84px] max-w-5xl">
          {title}
        </h1>
        <div className="mt-5 h-[2px] w-16 bg-cyan pulse-line" />
        <p className="mt-6 max-w-xl text-[15px] md:text-[16px] leading-relaxed text-white/70">{subtitle}</p>
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
