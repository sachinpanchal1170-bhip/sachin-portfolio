import { useLayoutEffect, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Nav from './components/Nav';
import Hero from './sections/Hero';
import About from './sections/About';
import Principles from './sections/Principles';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Process from './sections/Process';
import GitHub from './sections/GitHub';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import CaseStudy from './pages/CaseStudy';
import ScrollProgress from './components/ui/ScrollProgress';
import { useRoute } from './hooks/useRoute';

function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Principles />
      <Skills />
      <Experience />
      <Projects />
      <GitHub />
      <Process />
      <Education />
      <Contact />
    </main>
  );
}

export default function App() {
  const route = useRoute();
  const prev = useRef(route.name);
  const first = useRef(true);

  // Scroll handling when the view changes (the browser's own anchor jump happens before React renders).
  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const from = prev.current;
    prev.current = route.name;
    if (route.name === 'work') {
      window.scrollTo({ top: 0, behavior: 'instant' });
      first.current = false;
      return;
    }
    let saved: { y: number; hash: string } | null = null;
    try {
      saved = JSON.parse(sessionStorage.getItem('home-scroll') ?? 'null');
    } catch {
      /* ignore */
    }
    if (from === 'work' && saved && saved.hash === window.location.hash) {
      // Back from a case study: return to the exact place the visitor left.
      const y = saved.y;
      requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
    } else if (route.section) {
      const go = (behavior: ScrollBehavior) => document.getElementById(route.section!)?.scrollIntoView({ behavior });
      if (first.current || from === 'work') requestAnimationFrame(() => go('instant'));
      else go('smooth');
    }
    first.current = false;
  }, [route]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        onClick={(e) => {
          // Move focus without changing the hash, which would leave a case study.
          e.preventDefault();
          const m = document.getElementById('main');
          m?.setAttribute('tabindex', '-1');
          m?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <ScrollProgress />
      <Nav key={route.name} current={route.name === 'work' ? 'projects' : undefined} />
      {route.name === 'work' ? <CaseStudy key={route.id} id={route.id} /> : <Home />}
      <Footer />
    </MotionConfig>
  );
}
