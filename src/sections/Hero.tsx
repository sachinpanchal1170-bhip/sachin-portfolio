import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { hero, profile } from '../data/content';

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section id="home" aria-label="Introduction" className="grain relative flex min-h-[100svh] flex-col overflow-clip">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] top-[8%] size-[70vmax] rounded-full bg-[radial-gradient(circle,rgba(233,177,59,0.14),transparent_60%)] blur-2xl" />
        <div className="absolute -left-[20%] bottom-[-30%] size-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(120,140,255,0.06),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(239,233,221,0.035)_1px,transparent_1px)] bg-[size:calc(100%/12)_100%] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      </div>

      <div className="container-x relative flex flex-1 flex-col justify-center pb-24 pt-20 md:pt-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="eyebrow mb-6 flex flex-wrap items-center gap-3"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {profile.name} — {profile.title}
          <span className="text-muted">· {profile.location}</span>
        </motion.p>

        <h1 className="display max-w-4xl text-[clamp(2.75rem,9vw,4.5rem)] lg:text-[clamp(3.6rem,6vw,5.4rem)]">
          {hero.lines.map((line, i) => {
            const [first, ...rest] = line.split(' ');
            return (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.1, ease, delay: 0.25 + i * 0.12 }}
                >
                  {first} <em className={i === 1 ? 'text-accent' : 'text-paper-dim'}>{rest.join(' ')}</em>
                </motion.span>
              </span>
            );
          })}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.75 }}
          className="mt-8 max-w-[34rem] text-lg leading-relaxed text-paper-dim"
        >
          {hero.intro}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.9 }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a href="#projects" className="btn btn-primary">
            Explore my work <ArrowDown className="size-4" />
          </a>
          <a href="#contact" className="btn btn-ghost">
            Let’s connect <ArrowUpRight className="size-4" />
          </a>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-12 flex flex-wrap gap-2"
          aria-label="Focus areas"
        >
          {profile.focus.map((f) => (
            <li key={f} className="chip">
              {f}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="container-x absolute inset-x-0 bottom-6 hidden items-center gap-3 text-muted transition hover:text-paper md:flex"
      >
        <span className="relative h-8 w-5 rounded-full border border-line-strong">
          <span className="absolute left-1/2 top-1.5 h-1.5 w-[2px] -translate-x-1/2 rounded bg-accent [animation:scroll-dot_1.8s_ease-in-out_infinite]" />
        </span>
        <span className="eyebrow">Scroll</span>
      </a>
    </section>
  );
}
