import { Moon, Sun } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

export function ThemeToggle({ theme, toggle }: { theme: Theme; toggle: () => void }) {
  return <button type="button" onClick={toggle} className="grid h-11 w-11 place-items-center rounded-full border border-slate-200 text-slate-700 transition hover:border-accent-400 hover:text-accent-700 dark:border-slate-700 dark:text-slate-200" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}>{theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}</button>;
}
