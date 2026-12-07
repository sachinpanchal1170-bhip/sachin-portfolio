import type { ReactNode } from 'react';
import Reveal from './Reveal';

export default function SectionHeading({
  index,
  label,
  title,
  aside,
}: {
  index: string;
  label: string;
  title: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="mb-14 grid gap-8 md:mb-20 md:grid-cols-12 md:items-end">
      <Reveal className="md:col-span-8">
        <p className="eyebrow mb-6 flex items-center gap-3">
          <span className="text-accent">{index}</span>
          <span className="h-px w-8 bg-line-strong" />
          {label}
        </p>
        <h2 className="h-section">{title}</h2>
      </Reveal>
      {aside && (
        <Reveal delay={0.1} className="text-paper-dim md:col-span-4 md:pb-2">
          {aside}
        </Reveal>
      )}
    </div>
  );
}
