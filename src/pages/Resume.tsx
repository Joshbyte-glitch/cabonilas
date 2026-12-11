import { Download } from 'lucide-react';
import { Button, Container, Section, Card } from '../components/UI';
import { Seo } from '../components/Seo';
import { site } from '../data/content';

export default function Resume() {
  return (
    <>
      <Seo title="Resume" description="Preview Josh Brandon J. Cabonilas's resume and qualifications." path="/resume" />
      <Section>
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-accent-600">Resume</p>
              <h1 className="mt-3 font-display text-5xl font-bold">Experience at a glance</h1>
            </div>
            <Button href={`mailto:${site.email}`}><Download size={17} /> Request CV</Button>
          </div>

          <div id="resume-details">
            <Card className="mt-10 p-6 sm:p-10">
              <div className="border-b border-slate-200 pb-7 dark:border-slate-800">
                <h2 className="font-display text-3xl font-bold">{site.name}</h2>
                <p className="mt-3 text-slate-600 dark:text-slate-300">{site.location}</p>
                <p className="mt-1 text-slate-600 dark:text-slate-300">0948-463-5174 · {site.email}</p>
              </div>

              <div className="grid gap-10 pt-8 lg:grid-cols-[1fr_1fr]">
                <div className="space-y-9">
                  <section>
                    <h3 className="text-lg font-bold text-accent-600">Professional Summary</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">BSIT graduate focused on computer networking, LAN and IP configuration, network and connectivity troubleshooting, Linux fundamentals, information security, and dependable IT support. Seeking an entry-level networking, IT support, or cybersecurity opportunity.</p>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold text-accent-600">Education</h3>
                    <p className="mt-3 font-bold">Bachelor of Science in Information Technology</p>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">Pamantasan ng Lungsod ng Valenzuela, Philippines</p>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">Computer Networks, Information Security & Application Development, Systems Analysis & Design, Database Management, and other BSIT coursework.</p>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold text-accent-600">Work Experience</h3>
                    <p className="mt-3 font-bold">On-the-Job Training — Toyota Quezon Avenue, Inc.</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 leading-7 text-slate-600 dark:text-slate-300">
                      <li>Assisted with desktop and laptop workstation areas and workplace IT support tasks.</li>
                      <li>Handled network cabinets, patch cabling, network devices, and connectivity-related equipment areas.</li>
                      <li>Inspected desktop computer components including motherboards, memory, cooling, storage, power supplies, and internal cables.</li>
                      <li>Worked with office devices and peripherals, including printers and workstations, under workplace supervision.</li>
                    </ul>
                  </section>
                </div>

                <div className="space-y-9">
                  <section>
                    <h3 className="text-lg font-bold text-accent-600">Academic Projects</h3>
                    <ul className="mt-3 space-y-3 leading-7 text-slate-600 dark:text-slate-300">
                      <li><strong>Petcare E-Commerce Website:</strong> E-commerce platform for pet food, supplies, accessories, and grooming products.</li>
                      <li><strong>Sabay Sayaw:</strong> Rhythm game where players match arrow-key prompts to the beat.</li>
                    </ul>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold text-accent-600">Technical Skills</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300"><strong>Networking:</strong> LAN and IP configuration, cabling, connectivity troubleshooting, computer networks, switches and network access support.</p>
                    <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300"><strong>Cybersecurity foundations:</strong> Information security concepts, system protection, secure troubleshooting practices, and Linux fundamentals.</p>
                    <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300"><strong>IT support:</strong> Hardware and software troubleshooting, computer and peripheral assistance, Windows support, and installation issues.</p>
                    <p className="mt-2 leading-7 text-slate-600 dark:text-slate-300"><strong>Operating systems and tools:</strong> Windows, Linux (LF101), VS Code, Git/GitHub, Microsoft Office, and technical documentation tools.</p>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold text-accent-600">Certification</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">Introduction to Linux (LF101) — The Linux Foundation</p>
                  </section>

                  <section>
                    <h3 className="text-lg font-bold text-accent-600">Seminars and Training</h3>
                    <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">Full Stack Web Developer seminar — Pamantasan ng Lungsod ng Valenzuela. Completed as additional professional development while maintaining networking and cybersecurity as the primary career focus.</p>
                  </section>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
    </>
  );
}
