import { Link } from 'react-router-dom';

type LogoProps = {
  compact?: boolean;
  to?: string;
};

export function Logo({ compact = false, to = '/' }: LogoProps) {
  return (
    <Link to={to} className="group flex items-center gap-2.5 shrink-0" aria-label="KADS LABS home">
      <svg
        viewBox="0 0 48 48"
        className={`${compact ? 'h-8 w-8' : 'h-10 w-10 md:h-11 md:w-11'} shrink-0 transition-transform duration-300 group-hover:scale-[1.04]`}
        fill="none"
        aria-hidden
      >
        <path
          d="M24 3.2L43.2 14.2V33.8L24 44.8L4.8 33.8V14.2L24 3.2Z"
          stroke="white"
          strokeWidth="2.15"
          strokeLinejoin="round"
          className="transition-colors duration-300 group-hover:stroke-cyan"
        />
        <path
          d="M17.2 16.4L27.6 24L17.2 31.6"
          stroke="#00E5E5"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M27.6 24H34.4" stroke="#00E5E5" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-logo text-[17px] md:text-[19px] font-extrabold tracking-[0.14em] text-white">
          KADS
        </span>
        <span className="font-logo text-[8.5px] md:text-[9.5px] font-semibold tracking-[0.52em] text-white/80 pl-[1px] mt-[3px]">
          LABS
        </span>
      </span>
    </Link>
  );
}
