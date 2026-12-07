import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GITHUB_USER, profile, repos as approved, type Repo } from '../data/content';
import SectionHeading from '../components/ui/SectionHeading';
import Reveal from '../components/ui/Reveal';
import { GithubIcon } from '../components/ui/BrandIcons';
import { workHref } from '../hooks/useRoute';
import { rememberScroll } from './Projects';

type ApiRepo = { name: string; html_url: string; homepage: string | null; pushed_at: string };
type Item = Repo & { url: string; updated?: string };

const CACHE_KEY = 'gh-repos-v2';
const fmt = (iso?: string) => (iso ? new Date(iso).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : undefined);

/**
 * Allowlist: only the repositories listed in `repos` (content.ts) are ever shown. Nothing else from
 * GitHub is added. To keep unlisted repositories out of the page and out of visitors' network traffic,
 * the API is asked about each approved repository by name (one small request each) rather than for the
 * full repository list. The API only supplies the "Updated" date. If it is unavailable or rate-limited,
 * the approved list still shows without dates. No stars or counts are shown.
 */
function useRepos(): { items: Item[]; live: boolean } {
  const base: Item[] = approved.map((r) => ({ ...r, url: `https://github.com/${GITHUB_USER}/${r.name}` }));
  const [state, setState] = useState<{ items: Item[]; live: boolean }>({ items: base, live: false });

  useEffect(() => {
    let alive = true;
    sessionStorage.removeItem('gh-repos-v1'); // older cache held the full repository list
    const merge = (api: ApiRepo[]) => {
      const byName = new Map(api.map((a) => [a.name.toLowerCase(), a]));
      const items = base.map((r) => {
        const a = byName.get(r.name.toLowerCase());
        return a ? { ...r, url: a.html_url, updated: a.pushed_at, live: r.live ?? a.homepage ?? undefined } : r;
      });
      if (alive) setState({ items, live: api.length > 0 });
    };

    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      try {
        merge(JSON.parse(cached));
        return;
      } catch {
        /* ignore bad cache */
      }
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    Promise.allSettled(
      approved.map((r) =>
        fetch(`https://api.github.com/repos/${GITHUB_USER}/${r.name}`, {
          signal: ctrl.signal,
          headers: { Accept: 'application/vnd.github+json' },
        })
          .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
          // Keep only the fields the page uses.
          .then((a: ApiRepo): ApiRepo => ({ name: a.name, html_url: a.html_url, homepage: a.homepage, pushed_at: a.pushed_at })),
      ),
    )
      .then((results) => {
        const data = results.flatMap((x) => (x.status === 'fulfilled' ? [x.value] : []));
        if (data.length) sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
        merge(data);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      alive = false;
      ctrl.abort();
    };
  }, []);

  return state;
}

function RepoRow({ r }: { r: Item }) {
  return (
    <article className="group grid gap-4 border-t border-line py-7 md:grid-cols-12 md:items-baseline md:gap-8">
      <div className="md:col-span-4">
        <h3 className="text-xl font-medium tracking-tight">{r.title}</h3>
        <p className="mt-1 font-mono text-xs text-muted">
          {GITHUB_USER}/{r.name}
          {r.updated && <> · updated {fmt(r.updated)}</>}
        </p>
      </div>
      <div className="md:col-span-5">
        <p className="leading-relaxed text-paper-dim">{r.description}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
          {r.tech.map((t) => (
            <li key={t} className="chip h-7 text-[0.75rem]">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:col-span-3 md:justify-end">
        {r.caseStudy && (
          <a href={workHref(r.caseStudy)} onClick={rememberScroll} className="link-u text-accent">
            Case study
          </a>
        )}
        <a href={r.url} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1.5 text-paper">
          <GithubIcon className="size-3.5" /> Code<span className="sr-only"> for {r.title} (opens in a new tab)</span>
        </a>
        {r.live && (
          <a href={r.live} target="_blank" rel="noopener noreferrer" className="link-u inline-flex items-center gap-1 text-paper">
            Live <ArrowUpRight className="size-3.5" /><span className="sr-only"> demo of {r.title} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}

export default function GitHub() {
  const { items, live } = useRepos();
  return (
    <section id="github" className="border-t border-line py-28 md:py-40">
      <div className="container-x">
        <SectionHeading
          index="05"
          label="On GitHub"
          title={
            <>
              Code you can <em className="text-accent">open</em> and read.
            </>
          }
          aside={
            <div className="space-y-5">
              <p>The public code behind the personal projects above. PrintDeed client work isn’t public, so it isn’t here.</p>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <GithubIcon className="size-4" /> @{GITHUB_USER} <ArrowUpRight className="size-4 text-muted" />
              </a>
            </div>
          }
        />
        <ul className="border-b border-line">
          {items.map((r, i) => (
            <Reveal as="li" key={r.name} delay={i * 0.05}>
              <RepoRow r={r} />
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 font-mono text-xs text-muted" aria-live="polite">
          {live ? 'Dates loaded live from GitHub.' : 'Showing saved repository list.'}
        </p>
      </div>
    </section>
  );
}
