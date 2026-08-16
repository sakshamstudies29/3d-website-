import { PillButton } from './Buttons';

type SubNavProps = {
  items: string[];
  cta?: { label: string; to: string };
  marker?: 'bar' | 'square';
};

export function SubNav({ items, cta, marker = 'square' }: SubNavProps) {
  return (
    <div className="flex items-center justify-between gap-4 mb-6 md:mb-8">
      <div className="flex items-center min-w-0">
        {marker === 'bar' ? (
          <span className="mr-3 hidden sm:inline-block h-10 w-2.5 bg-cyan shrink-0" />
        ) : (
          <span className="mr-3 hidden sm:inline-block h-2.5 w-2.5 bg-cyan shrink-0" />
        )}
        <div className="flex items-center gap-4 md:gap-7 overflow-x-auto no-scrollbar">
          {items.map((item) => (
            <span
              key={item}
              className="whitespace-nowrap text-[10.5px] md:text-[12px] tracking-[0.2em] uppercase text-white/80"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      {cta && (
        <PillButton to={cta.to} arrow className="shrink-0 hidden md:inline-flex">
          {cta.label}
        </PillButton>
      )}
    </div>
  );
}
