import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Container, Section } from '../components/UI';
import { Seo } from '../components/Seo';

export default function NotFound(){return <><Seo title="404" description="Page not found"/><Section><Container><div className="mx-auto max-w-xl text-center"><p className="font-display text-8xl font-bold text-accent-600">404</p><h1 className="mt-4 font-display text-4xl font-bold">This page wandered off.</h1><p className="mt-4 text-slate-600 dark:text-slate-300">The page you’re looking for doesn’t exist or may have moved.</p><Link to="/" className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-bold text-white dark:bg-white dark:text-slate-950"><ArrowLeft size={16}/> Back to home</Link></div></Container></Section></>}
