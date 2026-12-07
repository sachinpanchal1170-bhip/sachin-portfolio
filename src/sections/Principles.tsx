import { principles } from '../data/content';
import Reveal from '../components/ui/Reveal';

/** Personal brand: what I do, what I deliver, how I think. */
export default function Principles() {
  return (
    <section aria-labelledby="principles-title" className="py-28 md:py-36">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow mb-6">What I bring</p>
            <h2 id="principles-title" className="font-serif text-4xl leading-[1.05] md:text-5xl">
              A developer who sits between the <em className="text-accent">store</em>, the <em className="text-accent">code</em> and the
              <em className="text-accent"> workflow</em>.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-paper-dim">
              I set up and customise e‑commerce, build database‑driven applications, and automate the repetitive parts with AI‑assisted
              tools — so the people using the result can get on with their work.
            </p>
          </Reveal>

          <ol className="lg:col-span-6 lg:col-start-7">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="group grid grid-cols-[3rem_1fr] gap-4 border-t border-line py-8 last:border-b">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  <div>
                    <h3 className="text-2xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-1">
                      {p.title}
                    </h3>
                    <p className="mt-3 leading-relaxed text-paper-dim">{p.text}</p>
                  </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
