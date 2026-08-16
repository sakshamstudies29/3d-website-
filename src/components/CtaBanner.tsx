import { FilledButton, OutlineButton } from './Buttons';
import { Reveal } from './Reveal';

export function CtaBanner() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-10 pb-16 md:pb-20">
      <Reveal>
        <div className="mx-auto max-w-[1440px] overflow-hidden rounded-2xl border border-cyan/20 bg-gradient-to-br from-[#0ea5e9] via-[#2563eb] to-[#0e7490] px-6 py-14 md:px-16 md:py-20 text-center">
          <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-white">
            Let's build something extraordinary
          </span>
          <h2 className="mt-5 font-display text-[36px] md:text-[56px] font-extrabold uppercase leading-[0.9] text-white">
            Ready to transform
            <br />
            your business?
          </h2>
          <p className="mt-4 mx-auto max-w-xl text-[15px] text-white/85">
            Get in touch today and let's discuss how KADS LABS can turn your vision into reality.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <FilledButton to="/contact" arrow className="!bg-white !text-[#0b1b3a] hover:!bg-cyan">
              START A PROJECT
            </FilledButton>
            <OutlineButton to="/contact" className="!border-white/70 !text-white hover:!border-white">
              CONTACT US
            </OutlineButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
