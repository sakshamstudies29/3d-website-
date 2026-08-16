import { PageHero } from '../components/PageHero';
import { PageShell } from '../components/PageShell';
import { FilledButton } from '../components/Buttons';

export function Privacy() {
  return (
    <PageShell>
      <PageHero
        kicker="LEGAL"
        title={<>PRIVACY <span className="text-cyan">POLICY</span></>}
        subtitle="How KADS LABS collects, uses, and protects the information you share with us."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6 text-[15px] leading-relaxed text-white/70">
          <p>We collect only what we need to respond to inquiries, deliver work, and improve the studio. That typically includes your name, email, company, and project details.</p>
          <p>We never sell personal data. Forms are used to start a conversation — not to build a marketing list you did not ask for. You can unsubscribe from any newsletter at any time.</p>
          <p>Project work is covered by a mutual NDA on request. Production systems follow least-privilege access, encrypted transport, and named owners.</p>
          <p>Questions: founderskadslabs@gmail.com</p>
        </div>
      </section>
    </PageShell>
  );
}

export function Terms() {
  return (
    <PageShell>
      <PageHero
        kicker="LEGAL"
        title={<>TERMS OF <span className="text-cyan">SERVICE</span></>}
        subtitle="The ground rules for working with KADS LABS."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 space-y-6 text-[15px] leading-relaxed text-white/70">
          <p>Engagements begin with a written scope, timeline, and investment. Work starts after a kickoff and the first invoice is cleared.</p>
          <p>Intellectual property for commissioned work transfers to the client on final payment. KADS LABS retains the right to show non-confidential work in our portfolio unless otherwise agreed.</p>
          <p>Either party may pause or end an engagement with written notice. Completed work is billed; unused prepaid hours are refunded.</p>
        </div>
      </section>
    </PageShell>
  );
}

export function Careers() {
  return (
    <PageShell>
      <PageHero
        kicker="CAREERS"
        title={
          <>
            BUILD THE FUTURE
            <br />
            <span className="text-cyan">WITH US</span>
          </>
        }
        subtitle="We're hiring engineers, designers and marketers who refuse to ship ordinary work."
      >
        <FilledButton href="mailto:founderskadslabs@gmail.com" arrow>
          VIEW OPEN POSITIONS
        </FilledButton>
      </PageHero>
      <section className="pb-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { role: 'Product Engineer', loc: 'Remote / India', type: 'Full-time' },
            { role: 'Brand & Motion Designer', loc: 'Remote / India', type: 'Full-time' },
            { role: 'Growth Strategist', loc: 'Remote / India', type: 'Contract' },
          ].map((job) => (
            <a
              key={job.role}
              href="mailto:founderskadslabs@gmail.com"
              className="glass rounded-xl p-6 hover:border-cyan/50 transition-colors"
            >
              <div className="text-[11px] tracking-[0.2em] uppercase text-cyan">{job.type}</div>
              <h3 className="mt-3 font-display text-[28px] font-bold uppercase">{job.role}</h3>
              <p className="mt-2 text-[13px] text-white/55">{job.loc}</p>
            </a>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
