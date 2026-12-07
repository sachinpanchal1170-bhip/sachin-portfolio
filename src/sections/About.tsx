import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { about } from '../data/content';
import Reveal from '../components/ui/Reveal';

const marquee = ['Shopify storefronts', 'PHP & MySQL', 'Responsive UI', 'AI‑assisted development', 'Automation', 'Database design', 'Theme customisation'];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);

  return (
    <section id="about" ref={ref} className="relative border-t border-line py-28 md:py-40">
      <div className="container-x">
        <p className="eyebrow mb-6 flex items-center gap-3">
          <span className="text-accent">01</span>
          <span className="h-px w-8 bg-line-strong" />
          About
        </p>

        <div className="grid gap-14 lg:grid-cols-12">
          <motion.div style={{ y }} className="lg:col-span-7">
            <Reveal>
              <h2 className="h-section">
                {about.lead.split('—')[0]}
                <em className="text-accent">—{about.lead.split('—')[1]}</em>
              </h2>
            </Reveal>
          </motion.div>

          <div className="space-y-6 text-lg leading-relaxed text-paper-dim lg:col-span-5 lg:pt-4">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <dl className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {about.facts.map((f, i) => (
            <Reveal key={f.k} delay={i * 0.06} className="bg-ink p-6 md:p-8">
              <dt className="eyebrow mb-3">{f.k}</dt>
              <dd className="text-lg text-paper">{f.v}</dd>
            </Reveal>
          ))}
        </dl>

        <Reveal className="mt-10 flex flex-wrap items-center gap-3">
          <span className="eyebrow mr-2">Drawn to</span>
          {about.interests.map((x) => (
            <span key={x} className="chip">
              {x}
            </span>
          ))}
        </Reveal>
      </div>

      <div aria-hidden className="mt-24 overflow-hidden border-y border-line py-6 md:mt-32">
        <div className="flex w-max [animation:marquee_40s_linear_infinite] motion-reduce:[animation:none]">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10 pr-10 font-serif text-4xl text-paper/80 md:text-6xl">
              <span className={i % 2 ? 'italic text-paper-dim' : ''}>{m}</span>
              <span className="text-accent">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
