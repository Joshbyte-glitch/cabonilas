import { interests, timeline } from '../data/content';
import { Container, Section, Badge } from '../components/UI';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import profileImage from '../assets/image.png';

export default function About() {
  return (
    <>
      <Seo title="About" description="About Josh Brandon J. Cabonilas, his networking, IT support, Linux, and cybersecurity interests." path="/about" />
      <Section>
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal><img src={profileImage} alt="Josh Brandon J. Cabonilas portrait" className="h-[520px] w-full rounded-[2rem] object-cover" /></Reveal>
            <Reveal delay={0.08}>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-accent-600">A little about me</p>
              <h1 className="mt-4 font-display text-5xl font-bold leading-tight">Networking by curiosity.<br />Security by discipline.</h1>
              <div className="mt-6 space-y-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
                <p>I’m Josh Brandon J. Cabonilas, a BSIT graduate focused on computer networking, IT support, and cybersecurity fundamentals.</p>
                <p>My experience includes LAN and IP configuration, cabling, connectivity troubleshooting, hardware and software diagnosis, Linux fundamentals, and basic information security concepts.</p>
                <p>I’m seeking an entry-level networking, IT support, or cybersecurity opportunity where I can support reliable systems and continue developing strong technical security practices.</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>
      <Section className="border-t border-slate-100 dark:border-slate-900">
        <Container>
          <Reveal><h2 className="font-display text-4xl font-bold">Experience & education</h2></Reveal>
          <div className="mt-10 border-l border-slate-200 pl-6 dark:border-slate-800">
            {timeline.map((item, i) => <Reveal key={item.title} delay={i * 0.06}><div className="relative pb-10"><span className="absolute -left-[31px] top-1 h-2.5 w-2.5 rounded-full bg-accent-500 ring-4 ring-white dark:ring-slate-950" /><p className="text-sm font-bold text-accent-600">{item.period}</p><h3 className="mt-2 text-xl font-bold">{item.title}</h3><p className="mt-1 font-semibold text-slate-500 dark:text-slate-400">{item.organization}</p><p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">{item.description}</p></div></Reveal>)}
          </div>
        </Container>
      </Section>
      <Section><Container><Reveal><h2 className="font-display text-4xl font-bold">When I'm not working</h2><div className="mt-7 flex flex-wrap gap-3">{interests.map(item => <Badge key={item}>{item}</Badge>)}</div></Reveal></Container></Section>
    </>
  );
}
