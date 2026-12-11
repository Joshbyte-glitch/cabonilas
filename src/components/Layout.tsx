import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import type { Theme } from '../hooks/useTheme';

export function Layout({ theme, toggle }: { theme: Theme; toggle: () => void }) {
  const location = useLocation();
  const reduce = useReducedMotion();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [location.pathname]);
  return <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100"><Navbar theme={theme} toggle={toggle}/><main><AnimatePresence mode="wait"><motion.div key={location.pathname} initial={reduce ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: reduce ? 0 : 0.28 }}><Outlet/></motion.div></AnimatePresence></main><Footer/></div>;
}
