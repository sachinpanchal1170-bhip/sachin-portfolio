import type { CSSProperties } from 'react';
import { EyeOff } from 'lucide-react';
import type { Project } from '../data/content';
import { BrowserFrame, PhoneFrame, Shot } from './DeviceFrames';

export const desktopShot = (p: Project) => p.shots.find((s) => s.device === 'desktop');
export const mobileShot = (p: Project) => p.shots.find((s) => s.device === 'mobile');

/** A tinted stage that gives every project its own colour while keeping one layout. */
export const stageStyle = (p: Project): CSSProperties => ({
  background: `radial-gradient(120% 90% at 85% 0%, color-mix(in oklab, ${p.tint} 16%, transparent), transparent 60%), var(--color-ink-2)`,
});

/**
 * Typographic cover for projects without public screenshots. It deliberately looks nothing like an interface,
 * so nobody mistakes it for one, and it says why there is nothing to show.
 */
function TypeCover({ p, wide }: { p: Project; wide: boolean }) {
  const words = p.coverWords ?? [p.short];
  // Fewer words get a larger size, so short lists fill the card instead of leaving it empty.
  const size = wide
    ? 'text-[clamp(2rem,4.6vw,4rem)]'
    : words.length <= 3
      ? 'text-[clamp(2.4rem,5vw,4.6rem)]'
      : 'text-[clamp(1.8rem,3.3vw,3.1rem)]';
  return (
    <div
      className={
        wide
          ? 'relative flex flex-col gap-6 p-6 md:flex-row md:items-end md:justify-between md:p-10'
          : 'relative flex min-h-[240px] flex-col justify-between gap-8 p-6 md:aspect-[16/10] md:p-10'
      }
    >
      <ol className={wide ? 'flex flex-wrap items-baseline gap-x-8 gap-y-2' : 'space-y-1'}>
        {words.map((w, i) => (
          <li
            key={w}
            className={`font-serif leading-[0.98] ${size}`}
            style={{ color: i === 0 ? p.tint : undefined, opacity: i === 0 ? 1 : 0.42 - i * 0.04 }}
          >
            <span className="mr-3 align-top font-mono text-[0.7rem] tracking-widest text-muted">{String(i + 1).padStart(2, '0')}</span>
            {w}
          </li>
        ))}
      </ol>
      <p className={`flex shrink-0 items-center gap-2 self-start ${wide ? 'md:mb-2 md:self-end' : ''} rounded-full border border-line bg-ink/70 px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-wider text-muted`}>
        <EyeOff className="size-3" /> No public screenshots
      </p>
    </div>
  );
}

/** Real screenshots in device frames, or the typographic cover. Wrap in an element with `group` for hover. */
export default function ProjectVisual({ p, eager = false, wide = false, className = '' }: { p: Project; eager?: boolean; wide?: boolean; className?: string }) {
  const d = desktopShot(p);
  const m = mobileShot(p);
  return (
    <div className={`overflow-hidden rounded-2xl border border-line ${className}`} style={stageStyle(p)}>
      {!d ? (
        <TypeCover p={p} wide={wide} />
      ) : (
        <div className="relative aspect-[16/10] px-[6%] pt-[7%]">
          <BrowserFrame
            url={p.live}
            className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <Shot src={d.src} alt={d.alt} eager={eager} />
            </div>
          </BrowserFrame>
          {m && (
            <PhoneFrame className="absolute bottom-[-6%] right-[4%] w-[20%] min-w-[72px] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-4">
              <div className="aspect-[9/19.5] overflow-hidden">
                <Shot src={m.src} alt={m.alt} eager={eager} />
              </div>
            </PhoneFrame>
          )}
        </div>
      )}
    </div>
  );
}
