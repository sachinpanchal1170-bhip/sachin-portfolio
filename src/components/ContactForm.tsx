import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { profile } from '../data/content';

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'sending' | 'sent' | 'error';

/** Formspree form id (public, not a secret) — set VITE_FORMSPREE_ID in .env or your host's settings. */
const FORMSPREE_ID = (import.meta.env.VITE_FORMSPREE_ID as string | undefined)?.trim() || undefined;
const ENDPOINT = FORMSPREE_ID ? `https://formspree.io/f/${FORMSPREE_ID}` : undefined;

const LIMITS = { name: 80, email: 120, subject: 120, message: 4000 };
const empty: Fields = { name: '', email: '', subject: '', message: '' };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (f.message.trim().length < 20) e.message = 'Please write at least 20 characters.';
  (Object.keys(LIMITS) as (keyof Fields)[]).forEach((k) => {
    if (f[k].length > LIMITS[k]) e[k] = `Please keep this under ${LIMITS[k]} characters.`;
  });
  return e;
}

const mailtoHref = (f: Partial<Fields> = {}) => {
  const subject = encodeURIComponent(f.subject?.trim() || 'Portfolio enquiry');
  const body = encodeURIComponent(f.message?.trim() ? `${f.message.trim()}\n\n— ${f.name?.trim() ?? ''}` : '');
  return `mailto:${profile.email}?subject=${subject}${body ? `&body=${body}` : ''}`;
};

export default function ContactForm() {
  const [f, setF] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [errMsg, setErrMsg] = useState('');
  const honeypot = useRef<HTMLInputElement>(null);
  const openedAt = useRef(Date.now());
  const lastSent = useRef(0);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
    if (status === 'error' || status === 'sent') setStatus('idle');
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const errs = validate(f);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`cf-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    if (!ENDPOINT) {
      // No form service configured: hand the message to the visitor's own mail app (the notice above says so).
      window.location.href = mailtoHref(f);
      return;
    }

    // Spam guards: hidden honeypot filled, or submitted implausibly fast → pretend success, send nothing.
    if (honeypot.current?.value || Date.now() - openedAt.current < 2500) {
      setStatus('sent');
      setF(empty);
      return;
    }
    if (Date.now() - lastSent.current < 30_000) {
      setErrMsg('You just sent a message. Please wait a moment before sending another.');
      setStatus('error');
      return;
    }

    setStatus('sending');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15_000);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: f.name.trim(),
          email: f.email.trim(),
          subject: f.subject.trim(),
          message: f.message.trim(),
          _subject: `Portfolio: ${f.subject.trim()}`,
          _replyto: f.email.trim(),
        }),
        signal: ctrl.signal,
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const detail = data?.errors?.map((x: { message: string }) => x.message).join(' ') as string | undefined;
        throw new Error(detail || `The form service responded with ${res.status}.`);
      }
      lastSent.current = Date.now();
      setStatus('sent');
      setF(empty);
    } catch (err) {
      setErrMsg(
        (err as Error).name === 'AbortError'
          ? 'The request timed out. Please check your connection and try again.'
          : (err as Error).message || 'Something went wrong.',
      );
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  };

  const field =
    'w-full rounded-xl border bg-ink-2 px-4 py-3.5 text-paper placeholder:text-muted/60 outline-none transition-[border-color,background] duration-300 focus:border-accent focus:bg-ink-3 disabled:opacity-60';
  const errCls = (k: keyof Fields) => (errors[k] ? 'border-red-400/70' : 'border-line hover:border-line-strong');

  const Field = ({ k, label, type = 'text', auto, placeholder }: { k: Exclude<keyof Fields, 'message'>; label: string; type?: string; auto?: string; placeholder: string }) => (
    <div>
      <label htmlFor={`cf-${k}`} className="eyebrow mb-2 block">
        {label}
      </label>
      <input
        id={`cf-${k}`}
        name={k}
        type={type}
        autoComplete={auto}
        value={f[k]}
        onChange={set(k)}
        maxLength={LIMITS[k] + 20}
        disabled={status === 'sending'}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `cf-${k}-err` : undefined}
        className={`${field} ${errCls(k)}`}
        placeholder={placeholder}
      />
      {errors[k] && (
        <p id={`cf-${k}-err`} className="mt-2 text-sm text-red-300">
          {errors[k]}
        </p>
      )}
    </div>
  );

  if (status === 'sent') {
    return (
      <div role="status" className="card flex min-h-[420px] flex-col items-start justify-center p-8 md:p-12">
        <CheckCircle2 className="size-10 text-accent" strokeWidth={1.5} />
        <h3 className="mt-6 font-serif text-4xl">Message sent.</h3>
        <p className="mt-3 max-w-sm leading-relaxed text-paper-dim">Thank you for reaching out. I’ll reply to the email address you provided.</p>
        <button type="button" onClick={() => setStatus('idle')} className="btn btn-ghost mt-8">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative space-y-5 p-6 md:p-10" aria-describedby="cf-status">
      {!ENDPOINT && (
        <div className="flex gap-3 rounded-xl border border-line-strong bg-ink-3 p-4 text-sm leading-relaxed text-paper-dim">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-accent" />
          <p>
            <strong className="font-medium text-paper">This form doesn’t send anything by itself.</strong> “Open in email app” starts a new
            email in your own mail app with your subject and message filled in; you review it and press send there.
          </p>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        {Field({ k: 'name', label: 'Name', auto: 'name', placeholder: 'Your name' })}
        {Field({ k: 'email', label: 'Email', type: 'email', auto: 'email', placeholder: 'you@company.com' })}
      </div>
      {Field({ k: 'subject', label: 'Subject', placeholder: 'Role, project or question' })}
      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <label htmlFor="cf-message" className="eyebrow block">
            Message
          </label>
          <span className={`font-mono text-[0.68rem] ${f.message.length > LIMITS.message ? 'text-red-300' : 'text-muted'}`}>
            {f.message.length}/{LIMITS.message}
          </span>
        </div>
        <textarea
          id="cf-message"
          name="message"
          rows={6}
          value={f.message}
          onChange={set('message')}
          disabled={status === 'sending'}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'cf-message-err' : undefined}
          className={`${field} resize-y ${errCls('message')}`}
          placeholder="Tell me about the role or project…"
        />
        {errors.message && (
          <p id="cf-message-err" className="mt-2 text-sm text-red-300">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" ref={honeypot} name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div id="cf-status" role="status" aria-live="polite" className="min-h-5 max-w-sm text-sm">
          {status === 'error' && (
            <span className="flex gap-2 text-red-300">
              <AlertCircle className="mt-0.5 size-4 shrink-0" />
              <span>
                {errMsg}{' '}
                <a href={mailtoHref(f)} className="underline underline-offset-4">
                  Email me instead
                </a>
                .
              </span>
            </span>
          )}
          {status !== 'error' && <span className="text-muted">{ENDPOINT ? 'Messages go to my inbox through Formspree. I usually reply within a few days.' : 'Nothing is stored or sent by this site.'}</span>}
        </div>
        {ENDPOINT ? (
          <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:cursor-wait disabled:opacity-70">
            {status === 'sending' ? (
              <>
                Sending <Loader2 className="size-4 animate-spin" />
              </>
            ) : (
              <>
                Send message <Send className="size-4" />
              </>
            )}
          </button>
        ) : (
          <button type="submit" className="btn btn-primary">
            Open in email app <Mail className="size-4" />
          </button>
        )}
      </div>
    </form>
  );
}
