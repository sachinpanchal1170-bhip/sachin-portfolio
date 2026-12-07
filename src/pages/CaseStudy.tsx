import { useEffect, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info, Lock } from 'lucide-react';
import { projectGroups, projects, type Project } from '../data/content';
import { BrowserFrame, PhoneFrame, Shot } from '../components/DeviceFrames';
import ProjectVisual, { desktopShot, mobileShot, stageStyle } from '../components/ProjectVisual';
import Reveal from '../components/ui/Reveal';
import { GithubIcon } from '../components/ui/BrandIcons';
import { workHref } from '../hooks/useRoute';

function Block({ n, title, children, tint }: { n: string; title: string; children: ReactNode; tint: string }) {
  return (
    <Reveal as="section" className="grid gap-4 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16">
      <h2 className="flex items-baseline gap-3 md:col-span-4">
        <span className="font-mono text-xs" style={{ color: tint }}>
          {n}
        </span>
        <span className="text-xl font-medium tracking-tight md:text-2xl">{title}</span>
      </h2>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  );
}

function List({ items, tint }: { items: string[]; tint: string }) {
  return (
    <ul className="space-y-3.5">
      {items.map((h) => (
        <li key={h} className="flex gap-4 leading-relaxed text-paper-dim">
          <span className="mt-[0.75em] h-px w-4 shrink-0" style={{ background: tint }} />
          <span>{h}</span>
        </li>
      ))}
    </ul>
  );
}

function Links({ p }: { p: Project }) {
  if (!p.live && !p.repo) {
    return (
      <p className="inline-flex items-center gap-2 text-sm text-muted">
        <Lock className="size-3.5" /> No public demo or repository
      </p>
    );
  }
  return (
    <div className="flex flex-wrap gap-3">
      {p.live && (
        <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          Live demo <ArrowUpRight className="size-4" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <GithubIcon className="size-4" /> Source code <ArrowUpRight className="size-4 text-muted" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </div>
  );
}

function Gallery({ p }: { p: Project }) {
  const first = [desktopShot(p), mobileShot(p)];
  const rest = p.shots.filter((s) => !first.includes(s));
  const all = [...first.filter(Boolean), ...rest] as Project['shots'];
  if (all.length < 2) return null;
  const desktops = all.filter((s) => s.device === 'desktop');
  const mobiles = all.filter((s) => s.device === 'mobile');
  return (
    <Reveal as="section" aria-labelledby="cs-screens" className="border-t border-line py-12 md:py-16">
      <h2 id="cs-screens" className="mb-10 flex items-baseline gap-3">
        <span className="font-mono text-xs" style={{ color: p.tint }}>
          ●
        </span>
        <span className="text-xl font-medium tracking-tight md:text-2xl">Screens</span>
        <span className="ml-2 text-sm text-muted">Real screenshots of the live site</span>
      </h2>
      <div className="grid items-start gap-x-8 gap-y-12 md:grid-cols-12">
        <div className="space-y-12 md:col-span-9">
          {desktops.map((s) => (
            <figure key={s.src} className="group">
              <BrowserFrame url={p.live} className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                <Shot src={s.src} alt={s.alt} />
              </BrowserFrame>
              {s.caption && <figcaption className="mt-3 font-mono text-xs text-muted">{s.caption}</figcaption>}
            </figure>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-6 md:col-span-3 md:grid-cols-1 md:gap-12">
          {mobiles.map((s) => (
            <figure key={s.src} className="group">
              <PhoneFrame className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
                <Shot src={s.src} alt={s.alt} />
              </PhoneFrame>
              {s.caption && <figcaption className="mt-3 font-mono text-xs text-muted">{s.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function CaseStudy({ id }: { id: string }) {
  const i = projects.findIndex((x) => x.id === id);
  const p = projects[i];

  useEffect(() => {
    document.title = p ? `${p.name} — Case study · Sachin Panchal` : 'Project not found · Sachin Panchal';
    return () => {
      document.title = 'Sachin Panchal — Web Developer · Shopify · React · PHP';
    };
  }, [p]);

  if (!p) {
    return (
      <main id="main" className="container-x grid min-h-[80vh] place-content-center text-center">
        <h1 className="font-serif text-5xl">That project isn’t here.</h1>
        <a href="#projects" className="btn btn-ghost mx-auto mt-8">
          <ArrowLeft className="size-4" /> All work
        </a>
      </main>
    );
  }

  const group = projectGroups.find((g) => g.id === p.group)!;
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  let s = 0;
  const num = () => String(++s).padStart(2, '0');

  return (
    <main id="main" className="pt-24 md:pt-28">
      <article aria-labelledby="cs-title">
        {/* Header */}
        <header className="container-x">
          <nav aria-label="Breadcrumb" className="cs-in">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-muted">
              <li>
                <a href="#projects" className="inline-flex items-center gap-2 transition hover:text-paper">
                  <ArrowLeft className="size-3.5" /> Work
                </a>
              </li>
              <li aria-hidden>/</li>
              <li>
                <a href={`#work-${p.group}`} className="transition hover:text-paper">
                  {group.label}
                </a>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-paper-dim">
                {p.short}
              </li>
            </ol>
          </nav>

          <div className="cs-in mt-10 max-w-5xl">
            <div>
              <p className="eyebrow" style={{ color: p.tint }}>
                {p.category}
              </p>
              <h1 id="cs-title" className="mt-5 text-balance font-serif text-[clamp(2.5rem,6vw,5rem)] leading-[0.98] tracking-[-0.02em]">
                {p.name}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-paper-dim md:text-xl">{p.summary}</p>
            </div>
            <div className="mt-8">
              <Links p={p} />
            </div>
          </div>

          <dl className="cs-in mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 text-sm md:grid-cols-4">
            <div>
              <dt className="eyebrow mb-2">Category</dt>
              <dd>{group.label}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-2">Role</dt>
              <dd>{p.role}</dd>
            </div>
            {p.period && (
              <div>
                <dt className="eyebrow mb-2">When</dt>
                <dd>{p.period}</dd>
              </div>
            )}
            <div>
              <dt className="eyebrow mb-2">Stack</dt>
              <dd className="text-paper-dim">{p.tools.join(' · ')}</dd>
            </div>
          </dl>
        </header>

        {/* Hero visual */}
        <div className="container-x cs-in mt-10 md:mt-14">
          <div className="group">
            <ProjectVisual p={p} eager wide />
          </div>
          {p.privacyNote && (
            <p className="mt-4 flex max-w-3xl gap-2.5 text-sm leading-relaxed text-muted">
              <Info className="mt-0.5 size-4 shrink-0" style={{ color: p.tint }} />
              {p.privacyNote}
            </p>
          )}
        </div>

        {/* Body */}
        <div className="container-x mt-14 md:mt-20">
          <Block n={num()} title="Overview" tint={p.tint}>
            <p className="text-lg leading-relaxed text-paper md:text-xl">{p.overview}</p>
            <p className="mt-6 leading-relaxed text-paper-dim">
              <span className="eyebrow mr-3">Objective</span>
              {p.objective}
            </p>
          </Block>

          <Block n={num()} title="The problem" tint={p.tint}>
            <p className="font-serif text-2xl leading-snug text-paper md:text-[2rem]">{p.problem}</p>
          </Block>

          <Block n={num()} title="My role" tint={p.tint}>
            <p className="mb-6 text-lg">{p.role}</p>
            <List items={p.responsibilities} tint={p.tint} />
          </Block>

          <Block n={num()} title="What it does" tint={p.tint}>
            <List items={p.features} tint={p.tint} />
          </Block>

          <Block n={num()} title="How it’s built" tint={p.tint}>
            <List items={p.implementation} tint={p.tint} />
            <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies">
              {p.tools.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </Block>

          <Block n={num()} title="Challenges & approach" tint={p.tint}>
            <ol className="grid gap-4 sm:grid-cols-2">
              {p.challenges.map((c, k) => (
                <li key={c.title} className="rounded-2xl border border-line p-6 transition-colors duration-500 hover:border-line-strong" style={stageStyle(p)}>
                  <p className="font-mono text-[0.7rem] text-muted">Challenge {k + 1}</p>
                  <h3 className="mt-2 text-lg font-medium leading-snug">{c.title}</h3>
                  <p className="mt-3 text-[0.95rem] leading-relaxed text-paper-dim">{c.approach}</p>
                </li>
              ))}
            </ol>
          </Block>

          <Gallery p={p} />

          {p.limitations && (
            <Block n={num()} title="Known limits" tint={p.tint}>
              <List items={p.limitations} tint={p.tint} />
            </Block>
          )}

          <Reveal as="p" className="border-t border-line py-8 font-mono text-xs text-muted">
            Source for this page: {p.source}.
          </Reveal>
        </div>

        {/* Prev / next */}
        <nav aria-label="More case studies" className="border-t border-line">
          <div className="container-x grid md:grid-cols-2">
            <a href={workHref(prev.id)} className="group flex items-center gap-5 border-b border-line py-10 md:border-b-0 md:border-r md:pr-10">
              <ArrowLeft className="size-5 shrink-0 text-muted transition-transform duration-500 group-hover:-translate-x-1 group-hover:text-paper" />
              <span>
                <span className="eyebrow">Previous</span>
                <span className="mt-2 block text-balance font-serif text-2xl transition-colors group-hover:text-accent md:text-[1.75rem]">{prev.name}</span>
              </span>
            </a>
            <a href={workHref(next.id)} className="group flex items-center justify-end gap-5 py-10 text-right md:pl-10">
              <span>
                <span className="eyebrow">Next</span>
                <span className="mt-2 block text-balance font-serif text-2xl transition-colors group-hover:text-accent md:text-[1.75rem]">{next.name}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 text-muted transition-transform duration-500 group-hover:translate-x-1 group-hover:text-paper" />
            </a>
          </div>
        </nav>
      </article>
    </main>
  );
}
