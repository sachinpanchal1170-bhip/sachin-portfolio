import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import { profile } from '../data/content';
import Reveal from '../components/ui/Reveal';
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <section id="contact" className="grain relative overflow-clip border-t border-line py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute -bottom-1/2 left-1/2 size-[90vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(233,177,59,0.1),transparent_55%)]" />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="text-accent">08</span>
            <span className="h-px w-8 bg-line-strong" />
            Contact
          </p>
          <h2 className="display text-[clamp(3.2rem,10vw,9.5rem)]">
            Let’s build <em className="text-accent">something</em>
            <br />
            useful together.
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-paper-dim">
              I’m open to web development, Shopify and automation roles and projects. Email or LinkedIn is the quickest way to reach me.
            </p>

            <div className="mt-10 space-y-2">
              <div className="flex items-center gap-2">
                <a href={`mailto:${profile.email}`} className="group flex min-w-0 items-center gap-4 py-2">
                  <Mail className="size-5 shrink-0 text-accent" />
                  <span className="link-u truncate text-xl md:text-2xl">{profile.email}</span>
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-muted transition hover:border-paper hover:text-paper"
                >
                  {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
                </button>
                <span role="status" className="sr-only">
                  {copied ? 'Email copied' : ''}
                </span>
              </div>
              <p className="flex items-center gap-4 py-2 text-paper-dim">
                <MapPin className="size-5 text-accent" /> {profile.location}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <LinkedinIcon className="size-4" /> LinkedIn <ArrowUpRight className="size-4 text-muted" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <GithubIcon className="size-4" /> GitHub <ArrowUpRight className="size-4 text-muted" />
              </a>
              <a href={profile.resume} target="_blank" rel="noopener" className="btn btn-ghost">
                Résumé (PDF) <ArrowUpRight className="size-4 text-muted" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
