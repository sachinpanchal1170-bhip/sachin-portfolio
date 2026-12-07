import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * Fills SEO tags from VITE_SITE_URL (e.g. https://sachinpanchal.dev):
 * canonical + og:url + absolute image URLs, plus robots.txt and sitemap.xml at build time.
 * Without it, the canonical/og:url tags are left out rather than pointing at a placeholder.
 */
function seo(siteUrl: string | undefined): Plugin {
  const url = siteUrl?.replace(/\/+$/, '');
  return {
    name: 'portfolio-seo',
    transformIndexHtml(html) {
      const abs = (p: string) => (url ? `${url}${p}` : p);
      html = html.replaceAll('__OG_IMAGE__', abs('/images/og-card.jpg'));
      html = url
        ? html.replace('<!--__CANONICAL__-->', `<link rel="canonical" href="${url}/" />\n    <meta property="og:url" content="${url}/" />`)
        : html.replace('<!--__CANONICAL__-->', '');
      return html;
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`,
      });
      if (url) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}/</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod></url>\n</urlset>\n`,
        });
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  return {
    plugins: [react(), tailwindcss(), seo(env.VITE_SITE_URL)],
    build: { chunkSizeWarningLimit: 1200 },
  };
});
