# Domain options for Sachin Panchal

Checked on 4 December 2026 against the registries' public RDAP lookups and DNS. **Nothing has been purchased.**
Availability can change at any time, and a name can be listed as "premium" at a higher price. Confirm on the
registrar's checkout page before you buy.

| Domain | Registry lookup | Notes |
|---|---|---|
| **sachinpanchal.dev** | Not registered | **Recommended.** Reads as a developer portfolio. `.dev` requires HTTPS, which Vercel and Netlify provide automatically. |
| **sachinpanchal.com** | Not registered (Verisign RDAP returned no record; DNS lookup timed out) | The most recognisable choice. Worth buying as well, to protect the name and redirect it to `.dev`. |
| sachinpanchal.in | Not registered | Good local alternative for India |
| sachinpanchal.me | Not registered | Common for personal sites |
| sachin-panchal.dev / .com | Not registered | Hyphenated fallbacks; harder to say aloud |

**Suggested setup:** register `sachinpanchal.dev` as the main address. If budget allows, also take `sachinpanchal.com`
and redirect it to `.dev`. Typical yearly prices are roughly in the US$10–20 range for each, but check the
registrar, since promo and renewal prices differ.

Places to buy include Cloudflare Registrar (sells at cost), Porkbun, Namecheap and Squarespace Domains. You can also buy directly in Vercel under *Domains*, which sets up DNS for you.

## Connecting it (after purchase, with your approval to deploy)
1. **Vercel:** Project → Settings → Domains → add `sachinpanchal.dev` (and `www.sachinpanchal.dev`), then follow the
   DNS records Vercel shows. **Netlify:** Site → Domain management → Add a domain.
2. If you also own `.com`, add it to the same project and choose *Redirect to sachinpanchal.dev*.
3. Set `VITE_SITE_URL=https://sachinpanchal.dev` in the host's environment variables and redeploy. This turns on the
   canonical link, `og:url`, absolute share-image URLs and `sitemap.xml`.
4. Check a link preview, for example by pasting the URL into a LinkedIn post draft without posting it.
