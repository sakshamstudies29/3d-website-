import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

type Common = {
  children: ReactNode;
  className?: string;
  arrow?: boolean;
};

type Action =
  | { to: string; href?: never; onClick?: never }
  | { href: string; to?: never; onClick?: never }
  | { onClick: () => void; to?: never; href?: never };

function Inner({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight size={15} strokeWidth={2.4} className="translate-y-px" />}
    </>
  );
}

function wrap(className: string, props: Common & Action) {
  const inner = <Inner arrow={props.arrow}>{props.children}</Inner>;
  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={className}>
        {inner}
      </Link>
    );
  }
  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={className}>
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={'onClick' in props ? props.onClick : undefined} className={className}>
      {inner}
    </button>
  );
}

export function FilledButton(props: Common & Action) {
  return wrap(
    `glow-btn inline-flex items-center gap-2.5 rounded-md bg-cyan px-5 py-2.5 text-[12.5px] md:text-[13px] font-semibold tracking-[0.14em] text-[#03141a] uppercase hover:bg-[#5ffbfb] ${props.className ?? ''}`,
    props,
  );
}

export function OutlineButton(props: Common & Action) {
  return wrap(
    `glow-btn inline-flex items-center gap-2.5 rounded-md border border-white/55 bg-white/0 px-5 py-2.5 text-[12.5px] md:text-[13px] font-semibold tracking-[0.14em] text-white uppercase hover:border-cyan hover:text-cyan ${props.className ?? ''}`,
    props,
  );
}

export function PillButton(props: Common & Action) {
  return wrap(
    `glow-btn inline-flex items-center gap-2 rounded-full border border-cyan px-4 py-1.5 text-[11.5px] md:text-[12px] font-semibold tracking-[0.16em] text-cyan uppercase hover:bg-cyan/10 ${props.className ?? ''}`,
    props,
  );
}
