import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { SOCIALS } from '../lib/data';

const ICONS = {
  Facebook,
  LinkedIn: Linkedin,
  Instagram,
  YouTube: Youtube,
} as const;

export function SocialIcons({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      {SOCIALS.map((s) => {
        const Icon = ICONS[s.name];
        return (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.name}
            className="text-white/85 hover:text-cyan transition-colors duration-200 glow-text"
          >
            <Icon size={18} strokeWidth={1.75} />
          </a>
        );
      })}
    </div>
  );
}
