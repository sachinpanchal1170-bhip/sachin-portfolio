import { ArrowUp } from 'lucide-react';
import { nav, profile } from '../data/content';
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons';

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="container-x flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-serif text-4xl">
            Sachin <em className="text-accent">Panchal</em>
          </p>
          <p className="mt-2 text-sm text-muted">
            {profile.title} · {profile.location}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper-dim">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="link-u hover:text-paper">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full border border-line transition hover:border-paper">
            <LinkedinIcon className="size-4" />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full border border-line transition hover:border-paper">
            <GithubIcon className="size-4" />
          </a>
          <a href="#home" aria-label="Back to top" className="grid size-11 place-items-center rounded-full bg-paper text-ink transition hover:bg-accent">
            <ArrowUp className="size-4" />
          </a>
        </div>
      </div>
      <p className="container-x mt-10 font-mono text-xs text-muted">© {new Date().getFullYear()} {profile.fullName}. Designed & built with React and Three.js.</p>
    </footer>
  );
}
