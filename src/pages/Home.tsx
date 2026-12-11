import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { projects, site, skills } from '../data/content';
import { Container, Section, Button, Badge, Card } from '../components/UI';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import profileImage from '../assets/image.png';

export default function Home() {
  const reduce = useReducedMotion();
  return (
    <>
      <Seo title="Home" description={site.pitch} path="/" />
      <Section className="overflow-hidden pt-12 sm:pt-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_.92fr]">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent-200 bg-accent-50 px-3 py-1.5 text-xs font-bold text-accent-800 dark:border-accent-900 dark:bg-accent-950 dark:text-accent-300">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />{' '}
                {site.availability}
              </div>
              <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[78px]">
                Hi, I'm {site.name.split(' ')[0]}.<br />
                <span className="text-accent-600">
                  I support reliable networks and secure systems.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-300">
                {site.role}. {site.pitch}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/projects">
                  Explore my work <ArrowRight size={16} />
                </Button>
                <Button href="/contact" variant="secondary">
                  Let's talk
                </Button>
              </div>
            </motion.div>
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="relative"
            >
              <div className="absolute -inset-8 -z-10 rounded-full bg-accent-100/60 blur-3xl dark:bg-accent-900/20" />
              <div className="overflow-hidden rounded-[2rem] border border-white/60 shadow-2xl dark:border-slate-800">
                <img
                  src={profileImage}
                  alt="Josh Brandon Cabonilas, networking and IT support professional"
                  className="h-[460px] w-full object-cover sm:h-[560px]"
                />
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>
      <Section>
        <Container>
          <Reveal>
            <div className="mb-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-bold uppercase tracking-[.18em] text-accent-600">
                  Selected work
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                  Projects with purpose
                </h2>
              </div>
              <Link
                className="hidden text-sm font-bold text-accent-700 sm:block"
                to="/projects"
              >
                View all projects →
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects
              .filter((p) => p.featured)
              .map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.08}>
                  <Card className="group overflow-hidden">
                    <Link to={`/projects/${project.slug}`}>
                      <div className="overflow-hidden">
                        <img
                          src={project.image}
                          alt={`${project.title} project preview`}
                          className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-6">
                        <p className="text-xs font-bold uppercase tracking-wider text-accent-600">
                          {project.eyebrow}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-bold">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                          {project.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag}>{tag}</Badge>
                          ))}
                        </div>
                      </div>
                    </Link>
                  </Card>
                </Reveal>
              ))}
          </div>
        </Container>
      </Section>
      <Section className="border-y border-slate-100 dark:border-slate-900">
        <Container>
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
              <div>
                <p className="text-sm font-bold uppercase tracking-[.18em] text-accent-600">
                  Capabilities
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl">
                  Craft across disciplines
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-slate-200 p-4 font-bold dark:border-slate-800"
                  >
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
