import type { ReactNode } from 'react';

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 sm:px-8 ${className}`}>{children}</div>;
}
export function Section({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`py-16 sm:py-24 ${className}`}>{children}</section>;
}
export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <article className={`rounded-3xl border border-slate-200/80 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 ${className}`}>{children}</article>;
}
export function Badge({ children }: { children: ReactNode }) {
  return <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">{children}</span>;
}
export function Button({ children, href, variant = 'primary', onClick, type = 'button', disabled = false }: { children: ReactNode; href?: string; variant?: 'primary'|'secondary'|'ghost'; onClick?: () => void; type?: 'button'|'submit'; disabled?: boolean }) {
  const styles = variant === 'primary' ? 'bg-accent-600 text-white hover:bg-accent-700 shadow-md shadow-accent-600/20' : variant === 'secondary' ? 'border border-slate-300 bg-white text-slate-950 hover:border-accent-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white' : 'text-accent-700 hover:bg-accent-50 dark:text-accent-300 dark:hover:bg-accent-950';
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition ${styles} disabled:cursor-not-allowed disabled:opacity-60`;
  return href ? <a className={cls} href={href}>{children}</a> : <button className={cls} type={type} onClick={onClick} disabled={disabled}>{children}</button>;
}
