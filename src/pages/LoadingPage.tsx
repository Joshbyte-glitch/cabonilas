import { Container, Section } from '../components/UI';

export default function LoadingPage(){return <Section><Container><div className="animate-pulse"><div className="h-5 w-32 rounded bg-slate-200 dark:bg-slate-800"/><div className="mt-5 h-14 w-3/4 rounded-2xl bg-slate-200 dark:bg-slate-800"/><div className="mt-8 h-[360px] rounded-3xl bg-slate-100 dark:bg-slate-900"/></div></Container></Section>}
