import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Linkedin, Mail, MapPin, Menu, Moon, Sun, X } from 'lucide-react';
import {
  AWARDS,
  CAPABILITIES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  GLANCE,
  IMPACT,
  LANGUAGES,
  LEADERSHIP,
  NAV,
  PROFILE,
  PROJECTS,
  TOOLKIT,
} from './content.js';

/* ---------- small helpers ---------- */

// Turns "plain **bold** plain" into text with <strong> runs.
function rich(text) {
  return text.split('**').map((part, index) =>
    index % 2 === 1 ? (
      <strong key={index} className="font-semibold text-ink">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const saved = document.documentElement.dataset.theme;
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Follow the system setting until the visitor picks a theme themselves.
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!query?.addEventListener) return undefined;
    const onChange = (event) => {
      if (!document.documentElement.dataset.theme) setTheme(event.matches ? 'dark' : 'light');
    };
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode: the choice just lasts for this visit */
    }
    setTheme(next);
  };

  return [theme, toggle];
}

function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!element || reduced || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${shown ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function Eyebrow({ children, tone = 'default' }) {
  const colour = tone === 'band' ? 'text-band-accent' : 'text-accent';
  return <p className={`font-mono text-[11px] font-medium uppercase tracking-[0.2em] ${colour}`}>{children}</p>;
}

function SectionHead({ index, label, title, children }) {
  return (
    <Reveal className="grid gap-5 border-t border-line pt-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-end lg:gap-14">
      <div>
        <Eyebrow>
          {index} / {label}
        </Eyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-[2rem] leading-[1.1] tracking-[-0.015em] text-ink sm:text-[2.75rem]">
          {title}
        </h2>
      </div>
      {children ? <p className="max-w-md text-[15px] leading-7 text-muted lg:justify-self-end">{children}</p> : null}
    </Reveal>
  );
}

function Tag({ children }) {
  return (
    <li className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-body">{children}</li>
  );
}

function ThemeToggle({ theme, onToggle, className = '' }) {
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      className={`h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent ${className}`}
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
    </button>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
    >
      {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Email copied' : 'Copy email address'}</span>
    </button>
  );
}

/* ---------- page sections ---------- */

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#top" className="flex min-w-0 items-center gap-3" aria-label="Thelma Agnes Peter, back to top">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-accent font-display text-lg italic leading-none text-accent-ink">
            T
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold tracking-tight text-ink">{PROFILE.name}</span>
            <span className="hidden truncate text-xs text-muted sm:block">{PROFILE.title}</span>
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm text-muted lg:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} className="hidden sm:inline-flex" />
          <a
            href={PROFILE.cv}
            download={PROFILE.cvFile}
            aria-label="Download CV (PDF)"
            data-testid="header-cv"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-xs font-semibold text-paper transition hover:bg-accent hover:text-accent-ink"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-accent hover:text-accent lg:hidden"
          >
            {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-line bg-paper px-5 pb-5 pt-2 sm:px-8 lg:hidden"
        >
          <ul className="divide-y divide-line">
            {NAV.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center justify-between text-base font-medium text-ink"
                >
                  {item.label}
                  <ArrowUpRight className="h-4 w-4 text-muted" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between sm:hidden">
            <span className="text-sm text-muted">Appearance</span>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} className="inline-flex" />
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function GlanceCard() {
  const corner = 'absolute h-4 w-4 border-accent';
  return (
    <aside
      aria-label="Profile at a glance"
      className="rise relative self-start rounded-2xl border border-line bg-surface/90 p-6 shadow-[0_24px_60px_-28px_rgb(var(--ink)/0.28)] backdrop-blur sm:p-8"
      style={{ animationDelay: '260ms' }}
    >
      <span aria-hidden="true" className={`${corner} -left-px -top-px rounded-tl-2xl border-l-2 border-t-2`} />
      <span aria-hidden="true" className={`${corner} -right-px -top-px rounded-tr-2xl border-r-2 border-t-2`} />
      <span aria-hidden="true" className={`${corner} -bottom-px -left-px rounded-bl-2xl border-b-2 border-l-2`} />
      <span aria-hidden="true" className={`${corner} -bottom-px -right-px rounded-br-2xl border-b-2 border-r-2`} />

      <div className="flex items-center justify-between">
        <Eyebrow>At a glance</Eyebrow>
        <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Available
        </span>
      </div>

      <dl className="mt-6 divide-y divide-line">
        {GLANCE.map((row) => (
          <div key={row.term} className="grid grid-cols-[6.25rem_minmax(0,1fr)] gap-4 py-3.5 first:pt-0 last:pb-0">
            <dt className="pt-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{row.term}</dt>
            <dd className="text-sm font-medium leading-6 text-ink">{row.detail}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-page gap-12 px-5 pb-14 pt-12 sm:px-8 sm:pt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14 lg:pb-20 lg:pt-24">
        <div>
          <p
            className="rise inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent-soft px-4 py-2 text-xs font-medium text-accent"
            style={{ animationDelay: '0ms' }}
          >
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            Open to Business Analyst and Operations roles
          </p>

          <h1
            className="rise mt-7 font-display text-[2.7rem] leading-[1.03] tracking-[-0.022em] text-ink sm:text-6xl lg:text-[4.5rem]"
            style={{ animationDelay: '80ms' }}
          >
            I turn messy operations into <em className="font-normal text-accent">clear decisions.</em>
          </h1>

          <p
            className="rise mt-6 max-w-xl text-base leading-7 text-body sm:mt-7 sm:text-lg sm:leading-8"
            style={{ animationDelay: '160ms' }}
          >
            I’m Thelma, a Business &amp; Research Analyst with 3 years across process automation at KLA, IT operations
            and market research at Stellantis, and client operations at Bible Tours. I gather the requirements, build
            the dashboards and keep stakeholders aligned, so teams can act on what the data says.
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <a
              href={PROFILE.cv}
              download={PROFILE.cvFile}
              data-testid="hero-cv"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink shadow-[0_10px_24px_-10px_rgb(var(--accent)/0.7)] transition hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> Download CV
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/20 bg-surface px-6 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              <Mail className="h-4 w-4" aria-hidden="true" /> Email Thelma
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-1.5 px-2 text-sm font-semibold text-ink underline decoration-line decoration-2 underline-offset-[6px] transition hover:text-accent hover:decoration-accent"
            >
              LinkedIn <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <p className="rise mt-8 flex items-start gap-2 text-sm text-muted" style={{ animationDelay: '320ms' }}>
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            {PROFILE.location} · open to relocation {PROFILE.relocation}
          </p>
        </div>

        <GlanceCard />
      </div>

      <div className="relative border-y border-line bg-surface/70">
        <dl className="mx-auto grid max-w-page grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {IMPACT.map((item, index) => (
            <Reveal
              key={item.value + item.source}
              delay={index * 70}
              className={`flex flex-col py-7 pr-4 sm:py-9 ${index % 2 === 1 ? 'border-l border-line pl-5 sm:pl-8' : ''} ${
                index > 1 ? 'border-t border-line lg:border-t-0' : ''
              } ${index === 2 ? 'lg:border-l lg:pl-8' : ''}`}
            >
              <dt className="order-2 mt-3 text-sm leading-6 text-body">
                {item.label}
                <span className="mt-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  {item.source}
                </span>
              </dt>
              <dd className="order-1 font-display text-[2.75rem] leading-none tracking-[-0.02em] text-ink sm:text-6xl">
                {item.value}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="scroll-mt-20">
      <SectionHead index="01" label="Experience" title="Work that made operations measurably better.">
        Three roles across semiconductor, automotive and travel. Most recent first.
      </SectionHead>

      <ol className="mt-10">
        {EXPERIENCE.map((job) => (
          <Reveal
            as="li"
            key={job.company}
            data-testid="experience-entry"
            className="grid gap-6 border-t border-line py-9 first:border-t-0 first:pt-0 md:grid-cols-[15rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[17rem_minmax(0,1fr)]"
          >
            <div>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {job.period}
                {job.current ? (
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-accent">
                    Current
                  </span>
                ) : null}
              </p>
              <h3 className="mt-3 font-display text-[1.9rem] leading-tight tracking-[-0.01em] text-ink">
                {job.company}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-muted">
                {job.descriptor}
                <br />
                {job.location}
              </p>
            </div>

            <div className="space-y-8">
              {job.roles.map((role) => (
                <div key={role.title}>
                  <h4 className="text-lg font-semibold leading-snug tracking-tight text-ink">{role.title}</h4>
                  {role.period ? (
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{role.period}</p>
                  ) : null}
                  <ul className="mt-4 space-y-3">
                    {role.points.map((point) => (
                      <li key={point} className="flex gap-3 text-[15px] leading-7 text-body">
                        <span className="mt-[0.7rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        <span>{rich(point)}</span>
                      </li>
                    ))}
                  </ul>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Tools and methods">
                    {role.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="capabilities" className="scroll-mt-20">
      <SectionHead index="02" label="Capabilities" title="What I bring to a team.">
        Three things I do well, each backed by where I have already done it.
      </SectionHead>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {CAPABILITIES.map((item, index) => (
          <Reveal
            as="article"
            key={item.title}
            delay={index * 80}
            className="flex flex-col rounded-2xl border border-line bg-surface p-6 sm:p-7"
          >
            <span className="font-mono text-[11px] tracking-[0.14em] text-muted">0{index + 1}</span>
            <h3 className="mt-4 font-display text-2xl leading-tight tracking-[-0.01em] text-ink">{item.title}</h3>
            <p className="mt-3 text-[15px] leading-7 text-body">{item.description}</p>
            <div className="mt-auto pt-6">
              <p className="border-l-2 border-accent pl-4 text-sm leading-6 text-body">
                <span className="mb-1 block font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  Proof · {item.proofSource}
                </span>
                {item.proof}
              </p>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-4 rounded-2xl border border-line bg-surface p-6 sm:p-7">
        <h3 className="font-display text-2xl tracking-[-0.01em] text-ink">Toolkit</h3>
        <dl className="mt-5 divide-y divide-line">
          {TOOLKIT.map((row) => (
            <div key={row.group} className="grid gap-3 py-4 last:pb-0 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
              <dt className="pt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{row.group}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {row.items.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full bg-sunk px-3 py-1.5 text-[13px] font-medium leading-none text-ink"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <Reveal
            as="article"
            key={project.title}
            delay={index * 80}
            className="rounded-2xl border border-dashed border-line p-6 sm:p-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Independent project · {project.tool}
            </p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{project.title}</h3>
            <p className="mt-2 text-[15px] leading-7 text-body">{project.description}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="scroll-mt-20">
      <SectionHead index="03" label="Education" title="Trained in both business and technology.">
        A degree built around how businesses run, and certifications added alongside the work.
      </SectionHead>

      <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <Reveal as="article" className="flex flex-col rounded-2xl border border-band-line bg-band p-7 text-band-ink sm:p-9">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-band-accent">{EDUCATION.period}</p>
          <h3 className="mt-5 font-display text-[1.75rem] leading-tight tracking-[-0.01em] sm:text-[2rem]">
            {EDUCATION.degree}
          </h3>
          <p className="mt-2 text-sm text-band-muted">
            {EDUCATION.school} · {EDUCATION.place}
          </p>

          <div className="mt-8 flex items-end gap-4 border-t border-band-line pt-7">
            <p className="font-display text-6xl leading-none tracking-[-0.02em] text-band-gold">8.91</p>
            <p className="pb-1 text-sm leading-5 text-band-muted">
              GPA out of 10
              <span className="sr-only"> ({EDUCATION.gpa})</span>
            </p>
          </div>

          <div className="mt-auto pt-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-band-muted">Relevant courses</p>
            <ul className="mt-3 divide-y divide-band-line">
            {EDUCATION.courses.map((course) => (
              <li key={course.name} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                {course.name}
                {course.grade ? (
                  <span className="rounded-full border border-band-line px-2.5 py-0.5 font-mono text-xs text-band-accent">
                    {course.grade}
                  </span>
                ) : null}
              </li>
            ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-4">
          <Reveal as="article" delay={80} className="rounded-2xl border border-line bg-surface p-7 sm:p-9">
            <h3 className="font-display text-2xl tracking-[-0.01em] text-ink">Certifications</h3>
            <ul className="mt-4 divide-y divide-line">
              {CERTIFICATIONS.map((item) => (
                <li key={item.name} className="flex flex-col gap-0.5 py-3.5 last:pb-0">
                  <span className="text-[15px] font-semibold leading-6 text-ink">{item.name}</span>
                  <span className="text-sm text-muted">
                    {item.issuer}
                    {item.year ? ` · ${item.year}` : ''}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="article" delay={140} className="rounded-2xl border border-line bg-surface p-7 sm:p-9">
            <h3 className="font-display text-2xl tracking-[-0.01em] text-ink">Languages</h3>
            <p className="mt-3 text-[15px] leading-7 text-body">
              <span className="font-semibold text-ink">Fluent:</span> {LANGUAGES.fluent.join(', ')}
              <br />
              <span className="font-semibold text-ink">Also:</span> {LANGUAGES.additional.join(', ')}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Beyond() {
  return (
    <section id="beyond" className="scroll-mt-16 bg-band text-band-ink">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-24">
        <Reveal className="max-w-3xl">
          <Eyebrow tone="band">04 / Beyond work</Eyebrow>
          <h2 className="mt-4 font-display text-[2rem] leading-[1.1] tracking-[-0.015em] sm:text-[2.75rem]">
            A photojournalist’s eye for <em className="font-normal text-band-accent">detail.</em>
          </h2>
          <p className="mt-5 max-w-2xl text-[17px] leading-8 text-band-muted">
            Outside work I am a photojournalist. Covering Model United Nations conferences taught me to observe
            closely and tell a clear story on a deadline. I bring the same habits to analysis.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          <Reveal as="article" className="rounded-2xl border border-band-line p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-band-gold">
              Photojournalism · 2022–2023
            </p>
            <p className="mt-6 flex items-baseline gap-3">
              <span className="font-display text-7xl leading-none tracking-[-0.02em] text-band-gold">9+</span>
              <span className="text-base text-band-ink">Model UN awards</span>
            </p>
            <p className="mt-3 text-sm leading-6 text-band-muted">
              Won as a press photojournalist at conferences across Chennai and Bangalore.
            </p>
            <ul className="mt-7 divide-y divide-band-line border-t border-band-line">
              {AWARDS.map((award) => (
                <li key={award.title} className="flex items-start justify-between gap-4 py-4 last:pb-0">
                  <span>
                    <span className="block text-[15px] font-semibold leading-6">{award.title}</span>
                    <span className="block text-sm text-band-muted">{award.where}</span>
                  </span>
                  <span className="pt-0.5 font-mono text-xs text-band-muted">{award.year}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="article" delay={80} className="rounded-2xl border border-band-line p-7 sm:p-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-band-accent">
              Student leadership · 2021–2024
            </p>
            <h3 className="mt-6 font-display text-2xl leading-tight tracking-[-0.01em]">
              From Head of Administration to Vice President in three years.
            </h3>
            <p className="mt-3 text-sm leading-6 text-band-muted">
              At Camogenics, SRM’s official media partner, and the Department of Computer Science &amp; Engineering.
              Led teams running the inter-college events Monocle and Texus.
            </p>
            <ol className="mt-7 border-t border-band-line">
              {LEADERSHIP.map((step) => (
                <li
                  key={step.period}
                  className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-4 border-b border-band-line py-4 last:border-b-0 last:pb-0"
                >
                  <span className="pt-0.5 font-mono text-xs text-band-muted">{step.period}</span>
                  <span>
                    <span className="block text-[15px] font-semibold leading-6">
                      {step.role}, {step.org}
                    </span>
                    {step.also ? <span className="block text-sm text-band-muted">{step.also}</span> : null}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="mt-4 grid gap-4 sm:grid-cols-2">
          <p className="rounded-2xl border border-band-line p-6 text-sm leading-6 text-band-muted sm:p-7">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-band-ink">
              Volunteering · 2018–2019
            </span>
            Event Coordinator at Sampoorna NGO, which works to rehabilitate rural communities in India.
          </p>
          <p className="rounded-2xl border border-band-line p-6 text-sm leading-6 text-band-muted sm:p-7">
            <span className="mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-band-ink">
              Interests
            </span>
            Portrait photography as a photo club member, and choir singing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-16">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <Eyebrow>05 / Contact</Eyebrow>
          <h2 className="mt-5 max-w-3xl font-display text-[2.5rem] leading-[1.04] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.25rem]">
            Have a role in mind? <em className="font-normal text-accent">Let’s talk.</em>
          </h2>
          <p className="mt-6 max-w-xl text-[17px] leading-8 text-body">
            I am open to Business Analyst, Research Analyst and Operations roles. I am based in Chennai and open to
            relocation {PROFILE.relocation}.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-12 items-center gap-2 break-all rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink shadow-[0_10px_24px_-10px_rgb(var(--accent)/0.7)] transition hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4 shrink-0" aria-hidden="true" /> {PROFILE.email}
            </a>
            <CopyEmail />
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" /> {PROFILE.linkedinLabel}
            </a>
            <a
              href={PROFILE.cv}
              download={PROFILE.cvFile}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              <Download className="h-4 w-4" aria-hidden="true" /> CV (PDF)
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();

  return (
    <div className="min-h-screen bg-paper text-body">
      <a
        href="#experience"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-paper"
      >
        Skip to experience
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <div className="mx-auto max-w-page space-y-24 px-5 py-20 sm:space-y-28 sm:px-8 sm:py-24">
          <Experience />
          <Capabilities />
          <Education />
        </div>
        <Beyond />
        <Contact />
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-page flex-col gap-3 px-5 py-7 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <p className="no-print flex gap-5">
            <a href="#top" className="transition hover:text-ink">
              Back to top
            </a>
            <a href="/TAP/classic/" className="transition hover:text-ink">
              View classic version
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
