import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { WhatsAppFab } from './WhatsAppFab';

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-ink text-white">
      <Navbar />
      <main className="relative z-10">{children}</main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
