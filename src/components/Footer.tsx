import { Code2, BriefcaseBusiness, Mail, ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { site } from '../data/content';

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800">
      <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <Link to="/" className="font-display text-lg font-bold">{site.name}<span className="text-accent-600">.</span></Link>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} {site.name}. Built with care.</p>
        </div>
        <div className="flex items-center gap-2">
          <a className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 dark:border-slate-700" href={site.social[0].href} aria-label="GitHub"><Code2 size={17} /></a>
          <a className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 dark:border-slate-700" href={site.social[1].href} aria-label="LinkedIn"><BriefcaseBusiness size={17} /></a>
          <a className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 dark:border-slate-700" href={`mailto:${site.email}`} aria-label="Email"><Mail size={17} /></a>
          <button type="button" onClick={scrollTop} className="ml-2 grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950" aria-label="Back to top"><ArrowUp size={17} /></button>
        </div>
      </div>
    </footer>
  );
}
