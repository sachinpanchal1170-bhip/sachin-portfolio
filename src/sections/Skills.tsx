import { Code2, ShoppingBag, Sparkles, Layers, Wrench, Users } from 'lucide-react';
import { skills } from '../data/content';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';

const icons = { web: Code2, shopify: ShoppingBag, frontend: Layers, ai: Sparkles, tools: Wrench, soft: Users } as const;

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="02"
          label="Skills & Expertise"
          title={
            <>
              A full‑stack toolkit, <em className="text-paper-dim">tuned for commerce.</em>
            </>
          }
          aside={<p>Grouped by how I use them. No made‑up percentages: the tools, and what I use them for.</p>}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => {
            const Icon = icons[g.id as keyof typeof icons] ?? Code2;
            return (
              <Reveal key={g.id} delay={(i % 3) * 0.08} className="h-full">
                <TiltCard className="p-7 md:p-8">
                  <div className="flex h-full flex-col">
                    <div className="mb-10 flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-xl border border-line-strong bg-ink-3 text-accent">
                        <Icon className="size-5" strokeWidth={1.6} />
                      </span>
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    </div>
                    <h3 className="text-2xl font-medium tracking-tight">{g.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-paper-dim">{g.blurb}</p>
                    {g.note && <p className="mt-3 font-mono text-[0.68rem] uppercase tracking-wider text-accent/80">{g.note}</p>}
                    <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                      {g.items.map((s) => (
                        <li key={s} className="chip">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
