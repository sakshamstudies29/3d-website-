export function CornerAccent({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none hex-accent ${className}`} aria-hidden>
      <div className="h-7 w-7 md:h-8 md:w-8 bg-cyan shadow-[0_0_18px_rgba(0,229,229,0.45)]" />
    </div>
  );
}
