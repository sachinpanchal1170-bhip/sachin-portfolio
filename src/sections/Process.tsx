import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { process } from '../data/content';
import Reveal from '../components/ui/Reveal';
import { useMedia } from '../hooks/useMedia';

function Step({ s, i }: { s: (typeof process)[number]; i: number }) {
  return (
    <div className="card flex h-full flex-col justify-between p-8 md:p-10">
      <div className="flex items-start justify-between">
        <span className="font-serif text-7xl leading-none text-accent md:text-8xl">{s.n}</span>
        <span className="font-mono text-xs text-muted">
          {i + 1}/{process.length}
        </span>
      </div>
      <div className="mt-16">
        <h3 className="text-3xl font-medium tracking-tight">{s.title}</h3>
        <p className="mt-4 leading-relaxed text-paper-dim">{s.text}</p>
      </div>
    </div>
  );
}

const Intro = () => (
  <>
    <p className="eyebrow mb-6 flex items-center gap-3">
      <span className="text-accent">06</span>
      <span className="h-px w-8 bg-line-strong" />
      Process
    </p>
    <h2 className="h-section">
      How a task <em className="text-paper-dim">becomes</em> a working result.
    </h2>
  </>
);

export default function Process() {
  const desktop = useMedia('(min-width: 1024px)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Travel exactly far enough for the last card to land at the right content edge.
  const track = useRef<HTMLOListElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => {
      const el = track.current;
      if (!el) return;
      const gutter = Math.max(48, (window.innerWidth - 1320) / 2 + 48);
      setDist(Math.max(0, el.scrollWidth - window.innerWidth + gutter));
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [desktop, reduced]);
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);

  if (!desktop || reduced) {
    return (
      <section id="process" className="border-t border-line py-28">
        <div className="container-x">
          <Reveal className="mb-14">
            <Intro />
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2">
            {process.map((s, i) => (
              <Reveal as="li" key={s.n} delay={(i % 2) * 0.06} className="h-full">
                <Step s={s} i={i} />
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  // Desktop: pinned horizontal scroll.
  return (
    <section id="process" ref={ref} className="relative h-[300vh] border-t border-line">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="container-x mb-14 max-w-[1320px]">
          <Intro />
        </div>
        <motion.ol ref={track} style={{ x }} className="flex w-max gap-5 pl-[max(3rem,calc((100vw-1320px)/2+3rem))]">
          {process.map((s, i) => (
            <li key={s.n} className="h-[340px] w-[400px] shrink-0">
              <Step s={s} i={i} />
            </li>
          ))}
        </motion.ol>
        <div className="container-x mt-12">
          <div className="h-px w-full bg-line">
            <motion.div style={{ scaleX: scrollYProgress }} className="h-px origin-left bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}
