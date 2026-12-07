import type { ReactNode } from 'react';

/** Minimal browser chrome around a screenshot (or any content). */
export function BrowserFrame({ url, children, className = '' }: { url?: string; children: ReactNode; className?: string }) {
  const host = url ? url.replace(/^https?:\/\//, '').replace(/\/$/, '') : undefined;
  return (
    <div className={`overflow-hidden rounded-xl border border-line-strong bg-ink-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.85)] ${className}`}>
      <div className="flex h-8 items-center gap-1.5 border-b border-line px-3">
        <span className="size-2 rounded-full bg-paper/20" />
        <span className="size-2 rounded-full bg-paper/20" />
        <span className="size-2 rounded-full bg-paper/20" />
        {host && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-ink/70 px-3 py-0.5 font-mono text-[0.65rem] text-muted">{host}</span>
        )}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/** Phone outline for mobile screenshots. */
export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[1.6rem] border-[5px] border-ink-3 bg-ink-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] ring-1 ring-line-strong ${className}`}>
      <div className="relative overflow-hidden rounded-[1.25rem]">{children}</div>
    </div>
  );
}

export function Shot({ src, alt, eager = false, className = '' }: { src: string; alt: string; eager?: boolean; className?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`block w-full object-cover object-top ${className}`}
    />
  );
}
