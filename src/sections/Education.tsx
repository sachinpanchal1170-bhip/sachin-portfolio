import { Award, GraduationCap } from 'lucide-react';
import { certificates, education } from '../data/content';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';

export default function Education() {
  return (
    <section id="education" className="border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="07"
          label="Education & Certificates"
          title={
            <>
              Engineered, <em className="text-accent">then certified.</em>
            </>
          }
        />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="eyebrow mb-6 flex items-center gap-2">
              <GraduationCap className="size-4 text-accent" /> Academic
            </h3>
            <ol>
              {education.map((e, i) => (
                <Reveal as="li" key={e.degree} delay={i * 0.06} className="group grid gap-2 border-t border-line py-8 md:grid-cols-[9rem_1fr] md:gap-8">
                    <p className="font-mono text-sm text-accent">{e.period}</p>
                    <div>
                      <h4 className="text-2xl font-medium tracking-tight">{e.degree}</h4>
                      <p className="mt-2 text-paper-dim">
                        {e.school}, {e.place}
                      </p>
                      {e.note && (
                        <span className="mt-4 inline-block rounded-full bg-accent-soft px-3 py-1 font-mono text-xs text-accent">{e.note}</span>
                      )}
                    </div>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <h3 className="eyebrow mb-6 flex items-center gap-2">
              <Award className="size-4 text-accent" /> Certificates
            </h3>
            <ul className="space-y-4">
              {certificates.map((c, i) => (
                <Reveal as="li" key={c.name} delay={i * 0.08} className="card group relative overflow-hidden p-6 transition-colors duration-500 hover:border-accent/40">
                    <span className="absolute right-5 top-5 font-mono text-xs text-muted">{c.year}</span>
                    <p className="pr-12 text-lg leading-snug">{c.name}</p>
                    <p className="mt-2 text-sm text-paper-dim">{c.issuer}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
