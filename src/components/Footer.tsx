import { FormEvent, useState } from 'react';
import { Facebook, Globe, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { CONTACT } from '../lib/data';

export function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setDone(true);
    setEmail('');
  };

  return (
    <footer className="relative z-20 border-t border-cyan/15 bg-[#020617]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.4fr_0.7fr_0.7fr_1fr] gap-10">
          <div>
            <Logo compact />
            <p className="mt-3 text-[13px] tracking-[0.04em] text-cyan">Innovate. Build. Scale.</p>
            <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-white/55">
              KADS LABS is a global technology company building AI-powered software, SaaS platforms, and digital
              solutions for modern enterprises.
            </p>
            <div className="mt-5 glass rounded-md px-4 py-3 flex items-center gap-3 max-w-sm">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-amber-400/15 text-amber-300 text-[11px] font-bold">
                IN
              </span>
              <div>
                <div className="text-[10px] tracking-[0.16em] uppercase text-white/45">Government of India</div>
                <div className="text-[13px] text-white">MSME Registered</div>
                <div className="text-[11px] text-white/45">{CONTACT.msme}</div>
              </div>
            </div>
            <div className="mt-5 space-y-2 text-[13px] text-white/70">
              <a href={CONTACT.emailHref} className="flex items-center gap-2 hover:text-cyan">
                <Mail size={14} className="text-cyan" /> {CONTACT.email}
              </a>
              <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-cyan">
                <Phone size={14} className="text-cyan" /> {CONTACT.phone}
              </a>
              <a href={CONTACT.webHref} className="flex items-center gap-2 hover:text-cyan">
                <Globe size={14} className="text-cyan" /> {CONTACT.web}
              </a>
              <p className="flex items-start gap-2">
                <MapPin size={14} className="text-cyan mt-0.5" /> {CONTACT.locationFull}
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-[11px] tracking-[0.24em] uppercase text-white/45 mb-4">Divisions</h3>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li>KADS LABS</li>
              <li>KADS MEDIA</li>
              <li>KADS TECHNOLOGIES</li>
              <li>
                <Link to="/solutions" className="hover:text-cyan">
                  AI Solutions
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-cyan">
                  Enterprise
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] tracking-[0.24em] uppercase text-white/45 mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-[14px] text-white/75">
              <li>
                <Link to="/privacy" className="hover:text-cyan">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-cyan">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-cyan">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/company" className="hover:text-cyan">
                  Company
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] tracking-[0.24em] uppercase text-white/45 mb-4">Follow Us</h3>
            <div className="flex flex-wrap gap-2">
              {[
                { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                { Icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
                { Icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
                { Icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/80 hover:border-cyan hover:text-cyan"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
            <p className="mt-5 text-[12px] text-white/45">Subscribe for product updates & launches.</p>
            {done ? (
              <p className="mt-3 text-[13px] text-cyan">You're subscribed.</p>
            ) : (
              <form onSubmit={onSubmit} className="mt-3 flex gap-2">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 rounded-md border border-white/15 bg-black/30 px-3 py-2 text-[13px] outline-none focus:border-cyan"
                />
                <button
                  type="submit"
                  className="glow-btn rounded-md bg-cyan px-3 text-[#03141a] font-semibold"
                  aria-label="Subscribe"
                >
                  →
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-white/40">
          <p>© 2024 KADS LABS. All Rights Reserved.</p>
          <p>{CONTACT.msme}</p>
        </div>
      </div>
    </footer>
  );
}
