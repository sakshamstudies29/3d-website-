import { FormEvent, useState } from 'react';
import { Reveal } from './Reveal';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
    setEmail('');
  };

  return (
    <section className="relative px-4 sm:px-6 lg:px-10 pb-6">
      <Reveal>
        <div className="mx-auto max-w-[920px] glass rounded-2xl px-6 py-12 md:px-12 md:py-14 text-center">
          <span className="inline-flex items-center rounded-full border border-cyan/30 px-3 py-1 text-[10px] tracking-[0.28em] uppercase text-cyan">
            Newsletter
          </span>
          <h2 className="mt-5 font-display text-[34px] md:text-[46px] font-extrabold uppercase leading-[0.92]">
            Stay <span className="text-cyan">ahead</span> of the curve
          </h2>
          <p className="mt-3 text-[14px] md:text-[15px] text-white/60 max-w-lg mx-auto">
            Get AI insights, product launches, exclusive offers, and company updates straight to your inbox. No spam,
            ever.
          </p>
          {done ? (
            <p className="mt-7 text-cyan text-[14px] tracking-[0.14em] uppercase">You're on the list.</p>
          ) : (
            <form onSubmit={onSubmit} className="mt-7 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 rounded-md border border-white/15 bg-black/20 px-4 py-3 text-[14px] outline-none focus:border-cyan"
              />
              <button
                type="submit"
                className="glow-btn rounded-md bg-cyan px-6 py-3 text-[12px] font-semibold tracking-[0.16em] uppercase text-[#03141a]"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
