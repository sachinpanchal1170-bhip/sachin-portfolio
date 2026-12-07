import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { projectGroups, projects, type Project } from '../data/content';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import ProjectVisual from '../components/ProjectVisual';
import { workHref } from '../hooks/useRoute';

/** Remember where the visitor was, so "Back to work" returns them to the same spot. */
export const rememberScroll = () => sessionStorage.setItem('home-scroll', JSON.stringify({ y: window.scrollY, hash: window.location.hash }));

function ProjectRow({ p, n, feature }: { p: Project; n: number; feature: boolean }) {
  const href = workHref(p.id);
  return (
    <article
      aria-labelledby={`p-${p.id}`}
      className="group relative grid items-center gap-8 border-t border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-14"
    >
      <Reveal className={feature ? 'lg:col-span-7' : 'lg:col-span-6'}>
        <a href={href} onClick={rememberScroll} tabIndex={-1} aria-hidden className="block">
          <ProjectVisual p={p} className="transition-[border-color] duration-500 group-hover:border-line-strong" />
        </a>
      </Reveal>

      <Reveal delay={0.06} className={feature ? 'lg:col-span-5' : 'lg:col-span-6 lg:pr-8'}>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-mono text-sm" style={{ color: p.tint }}>
            {String(n).padStart(2, '0')}
          </span>
          <span className="eyebrow">{p.category}</span>
        </p>
        <h4 id={`p-${p.id}`} className={`mt-5 font-serif leading-[1.02] ${feature ? 'text-[2.4rem] md:text-[3.25rem]' : 'text-[2.1rem] md:text-[2.6rem]'}`}>
          <a href={href} onClick={rememberScroll} className="transition-colors hover:text-accent">
            {p.name}
          </a>
        </h4>
        <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-paper-dim">{p.summary}</p>

        <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-line pt-5 text-sm">
          <dt className="eyebrow pt-0.5">Role</dt>
          <dd>{p.role}</dd>
          {p.period && (
            <>
              <dt className="eyebrow pt-0.5">When</dt>
              <dd>{p.period}</dd>
            </>
          )}
          <dt className="eyebrow pt-0.5">Stack</dt>
          <dd className="text-paper-dim">{p.tools.join(' · ')}</dd>
        </dl>

        <div className="relative z-10 mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <a href={href} onClick={rememberScroll} className="inline-flex items-center gap-2 font-medium text-paper">
            Read the case study
            <ArrowRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1" style={{ color: p.tint }} />
            <span className="sr-only">: {p.name}</span>
          </a>
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1 text-paper-dim hover:text-paper">
              Live demo <ArrowUpRight className="size-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1 text-paper-dim hover:text-paper">
              Code <ArrowUpRight className="size-3.5" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </Reveal>
    </article>
  );
}

export default function Projects() {
  let n = 0;
  return (
    <section id="projects" className="border-t border-line pb-16 pt-28 md:pb-24 md:pt-40">
      <div className="container-x">
        <SectionHeading
          index="04"
          label="Selected Work"
          title={
            <>
              Work, <em className="text-accent">in detail.</em>
            </>
          }
          aside={
            <p>
              Professional work first, then personal and independent projects. Each one opens as a case study: the problem, my role, how it’s
              built and what was hard. Screenshots are real, and where I can’t show something I say why.
            </p>
          }
        />

        {/* Category index */}
        <nav aria-label="Project categories" className="mb-6 flex flex-wrap gap-2">
          {projectGroups.map((g) => (
            <a key={g.id} href={`#work-${g.id}`} className="chip h-9 px-4 transition hover:border-paper hover:text-paper">
              {g.label}
              <span className="ml-2 font-mono text-[0.7rem] text-muted">{projects.filter((p) => p.group === g.id).length}</span>
            </a>
          ))}
        </nav>

        {projectGroups.map((g, gi) => {
          const list = projects.filter((p) => p.group === g.id);
          return (
            <section key={g.id} id={`work-${g.id}`} aria-labelledby={`g-${g.id}`} className="scroll-mt-24 pt-14 md:pt-20">
              <Reveal>
                <header className="flex flex-wrap items-end justify-between gap-4">
                  <h3 id={`g-${g.id}`} className="flex items-baseline gap-4 text-2xl font-medium tracking-tight md:text-3xl">
                    <span className="font-mono text-xs text-accent">{String.fromCharCode(65 + gi)}</span>
                    {g.label}
                  </h3>
                  <p className="max-w-md text-sm text-muted">{g.blurb}</p>
                </header>
              </Reveal>
              <div className="mt-6">
                {list.map((p) => {
                  n += 1;
                  return <ProjectRow key={p.id} p={p} n={n} feature={g.id === 'professional'} />;
                })}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
