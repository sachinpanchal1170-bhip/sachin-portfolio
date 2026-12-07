import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { nav, profile } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';

const ids = nav.map((n) => n.id);

export default function Nav({ current }: { current?: string }) {
  const observed = useActiveSection(ids);
  const active = current ?? observed;
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(y > 40);
    setHidden(y > 500 && y > prev && !open);
  });

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color] duration-500 ${
          solid ? 'border-b border-line bg-ink/75 backdrop-blur-md' : 'border-b border-transparent'
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between md:h-[4.5rem]">
          <a href="#home" className="group flex items-baseline gap-2" aria-label="Sachin Panchal — back to top">
            <span className="font-serif text-2xl italic text-accent">sp</span>
            <span className="hidden text-sm tracking-tight text-paper-dim transition group-hover:text-paper sm:inline">
              Sachin Panchal
            </span>
          </a>

          <ul className="hidden items-center gap-1 rounded-full border border-line bg-ink-2/60 p-1 md:flex">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative block rounded-full px-4 py-2 text-sm transition-colors ${
                    active === n.id ? 'text-ink' : 'text-paper-dim hover:text-paper'
                  }`}
                >
                  {active === n.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-paper"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{n.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a href={profile.resume} target="_blank" rel="noopener" className="btn btn-ghost hidden h-10 px-4 text-sm lg:inline-flex">
              Résumé <ArrowUpRight className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full border border-line-strong md:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-ink/97 backdrop-blur-lg md:hidden"
          >
            <ul className="container-x flex h-full flex-col justify-center gap-2">
              {nav.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={`#${n.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-baseline gap-4 py-2 font-serif text-5xl ${
                      active === n.id ? 'text-accent' : 'text-paper'
                    }`}
                  >
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    {n.label}
                  </a>
                </motion.li>
              ))}
              <li className="mt-10">
                <a href={profile.resume} target="_blank" rel="noopener" className="btn btn-ghost">
                  Download résumé <ArrowUpRight className="size-4" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
