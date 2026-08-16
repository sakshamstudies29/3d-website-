import { MessageCircle } from 'lucide-react';
import { CONTACT } from '../lib/data';

export function WhatsAppFab() {
  return (
    <a
      href={CONTACT.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:scale-105 transition-transform"
    >
      <MessageCircle size={22} fill="currentColor" />
    </a>
  );
}
