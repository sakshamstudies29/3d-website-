import { Pause, Play } from 'lucide-react';

type TourControlProps = {
  active: boolean;
  onToggle: () => void;
};

export function TourControl({ active, onToggle }: TourControlProps) {
  return (
    <button
      type="button"
      data-lenis-prevent
      onClick={onToggle}
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-[#020617]/80 px-3.5 py-2 text-[10px] tracking-[0.22em] uppercase text-cyan backdrop-blur-md hover:bg-cyan hover:text-[#03141a] transition-colors"
      aria-label={active ? 'Pause auto tour' : 'Play auto tour'}
    >
      {active ? <Pause size={12} /> : <Play size={12} />}
      {active ? 'Pause tour' : 'Replay tour'}
    </button>
  );
}
