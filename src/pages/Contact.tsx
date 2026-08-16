import { FormEvent, useState } from 'react';
import { Calendar, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PageShell } from '../components/PageShell';
import { Newsletter } from '../components/Newsletter';
import { CONTACT } from '../lib/data';

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
};

const EMPTY: FormState = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm(EMPTY);
  };

  const field =
    'w-full bg-black/20 border border-white/15 rounded-md px-4 py-3 text-[14px] text-white placeholder:text-white/35 outline-none focus:border-cyan transition-colors';

  return (
    <PageShell>
      <PageHero
        kicker="GET IN TOUCH"
        title={
          <>
            LET'S START A
            <br />
            <span className="text-cyan">CONVERSATION</span>
          </>
        }
        subtitle="Fill out the form and we'll respond within 24 hours. Or reach us directly via email or WhatsApp."
      />

      <section className="pb-16">
        <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10 space-y-6">
          <div className="glass rounded-xl p-6 md:p-8">
            <h2 className="text-[18px] font-semibold mb-6">Contact directly</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <a href={CONTACT.emailHref} className="flex items-start gap-3 hover:text-cyan">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-cyan/40 text-cyan">
                  <Mail size={16} />
                </span>
                <span>
                  <span className="block text-[11px] tracking-[0.16em] uppercase text-white/45">Email</span>
                  <span className="text-[14px] break-all">{CONTACT.email}</span>
                </span>
              </a>
              <a href={CONTACT.phoneHref} className="flex items-start gap-3 hover:text-cyan">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-cyan/40 text-cyan">
                  <Phone size={16} />
                </span>
                <span>
                  <span className="block text-[11px] tracking-[0.16em] uppercase text-white/45">Phone</span>
                  <span className="text-[14px]">{CONTACT.phone}</span>
                </span>
              </a>
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-cyan/40 text-cyan">
                  <MapPin size={16} />
                </span>
                <span>
                  <span className="block text-[11px] tracking-[0.16em] uppercase text-white/45">Location</span>
                  <span className="text-[14px]">{CONTACT.location}</span>
                  <span className="block text-[12px] text-white/45">Uttar Pradesh, India — 274408</span>
                </span>
              </div>
            </div>

            <div className="mt-7 pt-6 border-t border-white/10">
              <p className="text-[11px] tracking-[0.2em] uppercase text-white/40 mb-3">Quick actions</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="glow-btn flex-1 inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-[13px] font-semibold text-white"
                >
                  <MessageCircle size={16} /> WhatsApp
                </a>
                <a
                  href={CONTACT.emailHref}
                  className="glow-btn flex-1 inline-flex items-center justify-center gap-2 rounded-md border border-white/20 px-5 py-3 text-[13px] font-semibold text-white hover:border-cyan"
                >
                  <Calendar size={16} /> Meeting
                </a>
              </div>
              <div className="mt-4 glass rounded-md px-4 py-3 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-amber-400/15 text-amber-300 text-[11px] font-bold">
                  IN
                </span>
                <div>
                  <div className="text-[10px] tracking-[0.16em] uppercase text-white/45">Government of India</div>
                  <div className="text-[13px]">MSME Registered · {CONTACT.msme}</div>
                </div>
              </div>
              <p className="mt-3 text-[12px] text-white/40">Your data is secure. We never spam.</p>
            </div>
          </div>

          <form onSubmit={onSubmit} className="glass rounded-xl p-6 md:p-8">
            {sent ? (
              <div className="py-10 text-center">
                <p className="font-display text-[40px] font-bold uppercase text-cyan">SIGNAL RECEIVED</p>
                <p className="mt-3 text-white/70">We will be in touch within 24 hours.</p>
                <button type="button" className="mt-6 text-[12px] tracking-[0.2em] uppercase text-cyan" onClick={() => setSent(false)}>
                  Send another
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="mb-2 block text-[11px] tracking-[0.16em] uppercase text-white/50">Full Name *</span>
                    <input required className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[11px] tracking-[0.16em] uppercase text-white/50">Email *</span>
                    <input required type="email" className={field} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[11px] tracking-[0.16em] uppercase text-white/50">Phone</span>
                    <input className={field} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 00000 00000" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[11px] tracking-[0.16em] uppercase text-white/50">Company</span>
                    <input className={field} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Your company" />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[11px] tracking-[0.16em] uppercase text-white/50">Service *</span>
                    <select required className={`${field} appearance-none`} value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                      <option value="" className="bg-[#020617]">Select a service</option>
                      <option value="web" className="bg-[#020617]">Web Development</option>
                      <option value="mobile" className="bg-[#020617]">Mobile Apps</option>
                      <option value="ai" className="bg-[#020617]">AI & Automation</option>
                      <option value="marketing" className="bg-[#020617]">Digital Marketing</option>
                      <option value="cloud" className="bg-[#020617]">Cloud Solutions</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-[11px] tracking-[0.16em] uppercase text-white/50">Budget</span>
                    <select className={`${field} appearance-none`} value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
                      <option value="" className="bg-[#020617]">Select (optional)</option>
                      <option value="25-75" className="bg-[#020617]">$25k – $75k</option>
                      <option value="75-150" className="bg-[#020617]">$75k – $150k</option>
                      <option value="150+" className="bg-[#020617]">$150k+</option>
                    </select>
                  </label>
                </div>
                <label className="block mt-4">
                  <span className="mb-2 block text-[11px] tracking-[0.16em] uppercase text-white/50">Tell us about your project *</span>
                  <textarea required rows={6} className={`${field} resize-none`} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe your project, goals, timeline..." />
                </label>
                <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-white/40">We respond within 24 hours. Your data stays private.</p>
                  <button type="submit" className="glow-btn inline-flex items-center gap-2 rounded-md bg-cyan px-6 py-3 text-[13px] font-semibold tracking-[0.16em] uppercase text-[#03141a]">
                    SEND MESSAGE →
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </section>

      <Newsletter />
    </PageShell>
  );
}
