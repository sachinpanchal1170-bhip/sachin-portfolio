import { useEffect, useState } from 'react';

/**
 * Tiny hash router. `#/work/<id>` opens a case study; any other hash (`#about`, `#projects`, …) is the home page
 * and scrolls to that section. Hash routes work on any static host without server rewrites.
 */
export type Route = { name: 'home'; section?: string } | { name: 'work'; id: string };

export const workHref = (id: string) => `#/work/${id}`;

function parse(hash: string): Route {
  const m = hash.match(/^#\/work\/([\w-]+)/);
  if (m) return { name: 'work', id: m[1] };
  const section = hash.replace(/^#/, '');
  return { name: 'home', section: section || undefined };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parse(window.location.hash));
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}
