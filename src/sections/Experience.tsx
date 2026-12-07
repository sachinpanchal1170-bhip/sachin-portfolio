import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { workHref } from '../hooks/useRoute';
import { rememberScroll } from './Projects';
import { experience } from '../data/content';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });

  return (
    <section id="experience" className="border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="03"
          label="Experience"
          title={
            <>
              Real stores, <em className="text-accent">real customers.</em>
            </>
          }
          aside={<p>Previously at PrintDeed, working on client‑facing Shopify e‑commerce, after internships in web and full‑stack development.</p>}
        />

        <ol ref={ref} className="relative">
          {/* Timeline spine */}
          <span aria-hidden className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line md:left-[calc(25%+7px)]" />
          <motion.span
            aria-hidden
            style={{ scaleY: scrollYProgress }}
            className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px origin-top bg-accent md:left-[calc(25%+7px)]"
          />

          {experience.map((r) => (
            <li key={r.company} className="relative grid gap-4 pb-16 pl-10 last:pb-0 md:grid-cols-4 md:gap-10 md:pl-0">
              <Reveal className="md:pr-10 md:text-right">
                <p className="font-mono text-sm text-accent">{r.period}</p>
                {r.location && (
                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted md:justify-end">
                    <MapPin className="size-3.5" /> {r.location}
                  </p>
                )}
              </Reveal>

              <span
                aria-hidden
                className={`absolute left-0 top-1 size-[15px] rounded-full border-2 md:left-[25%] ${
                  r.kind === 'role' ? 'border-accent bg-ink shadow-[0_0_0_6px_rgba(233,177,59,0.12)]' : 'border-line-strong bg-ink'
                }`}
              />

              <Reveal delay={0.08} className="md:col-span-3 md:pl-10">
                <div className={r.kind === 'role' ? 'card p-7 md:p-10' : 'py-1'}>
                  <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                    <h3 className={r.kind === 'role' ? 'font-serif text-4xl md:text-5xl' : 'text-xl font-medium'}>{r.company}</h3>
                    <span className="text-paper-dim">{r.title}</span>
                    {r.kind === 'role' && (
                      <span className="ml-auto rounded-full bg-accent-soft px-3 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-accent">
                        Previously
                      </span>
                    )}
                  </div>
                  <p className={`mt-4 leading-relaxed ${r.kind === 'role' ? 'text-lg text-paper' : 'text-paper-dim'}`}>{r.summary}</p>
                  {r.points.length > 0 && (
                    <ul className="mt-8 grid gap-4 md:grid-cols-2">
                      {r.points.map((p) => (
                        <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-paper-dim">
                          <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  )}
                  {r.company === 'PrintDeed' && (
                    <a href={workHref('printdeed-shopify')} onClick={rememberScroll} className="link-u mt-8 inline-flex items-center gap-2 text-sm text-accent">
                      Read the PrintDeed case study <ArrowRight className="size-4" />
                    </a>
                  )}
                  {r.kind === 'role' && (
                    <ul className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
                      {r.tags.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
