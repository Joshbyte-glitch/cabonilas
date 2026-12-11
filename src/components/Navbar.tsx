import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { site } from '../data/content';
import { ThemeToggle } from './ThemeToggle';
import type { Theme } from '../hooks/useTheme';

const links = [['/', 'Home'], ['/about','About'], ['/projects','Projects'], ['/skills','Skills'], ['/resume','Resume'], ['/notes','Notes'], ['/contact','Contact']] as const;

export function Navbar({ theme, toggle }: { theme: Theme; toggle: () => void }) {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90">
    <nav className="mx-auto flex h-20 max-w-[1180px] items-center justify-between px-5 sm:px-8" aria-label="Primary navigation">
      <Link to="/" className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-white" onClick={() => setOpen(false)}>{site.name}<span className="text-accent-600">.</span></Link>
      <div className="hidden items-center gap-1 lg:flex">{links.map(([to,label]) => <NavLink key={to} to={to} end={to === '/'} className={({isActive}) => `rounded-full px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-accent-50 text-accent-700 dark:bg-accent-950 dark:text-accent-300' : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'}`}>{label}</NavLink>)}</div>
      <div className="flex items-center gap-2"><ThemeToggle theme={theme} toggle={toggle}/><button type="button" className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 lg:hidden dark:border-slate-700" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle navigation">{open ? <X size={20}/> : <Menu size={20}/>}</button></div>
    </nav>
    {open && <div id="mobile-menu" className="border-t border-slate-200 px-5 py-4 lg:hidden dark:border-slate-800"><div className="mx-auto grid max-w-[1180px] grid-cols-2 gap-2">{links.map(([to,label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({isActive}) => `rounded-xl px-4 py-3 text-sm font-bold ${isActive ? 'bg-accent-50 text-accent-700 dark:bg-accent-950 dark:text-accent-300' : 'text-slate-700 dark:text-slate-200'}`}>{label}</NavLink>)}</div></div>}
  </header>;
}
