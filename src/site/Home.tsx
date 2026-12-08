import { useEffect, useState } from 'react';
import {
  bio,
  education,
  experience,
  hosting,
  now,
  profile,
  projects,
  skills,
  stats,
  type Project,
} from './content';
import { Placeholder, asset } from './components/Placeholder';
import { Reveal } from './components/Reveal';

const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'beyond', label: 'Beyond code' },
  { id: 'contact', label: 'Contact' },
];

function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

function Nav() {
  const active = useActiveSection();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`pf-nav ${scrolled ? 'pf-nav--scrolled' : ''}`}>
      <div className="pf-nav__inner">
        <a className="pf-nav__brand" href="#top">
          <span className="pf-nav__mono">{profile.initials}</span>
          <span>{profile.name}</span>
        </a>
        <button
          className="pf-nav__toggle"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? '✕' : '☰'}
        </button>
        <div className={`pf-nav__links ${open ? 'pf-nav__links--open' : ''}`}>
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={active === s.id ? 'is-active' : ''}
              onClick={() => setOpen(false)}
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}

function useRotating(words: string[], ms = 2200) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % words.length), ms);
    return () => clearInterval(t);
  }, [words.length, ms]);
  return words[i];
}

function CopyEmail({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      className={`pf-btn pf-btn--ghost ${className}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          window.location.href = `mailto:${profile.email}`;
        }
      }}
    >
      {copied ? 'Copied ✓' : 'Copy email'}
    </button>
  );
}

function Intro() {
  const word = useRotating(profile.focus);
  return (
    <header className="pf-intro" id="top">
      <div className="pf-intro__glow" aria-hidden />
      <div className="pf-container pf-intro__grid">
        <div>
          <div className="pf-eyebrow">
            <span className="pf-dot-live" /> {profile.openTo}
          </div>
          <h1 className="pf-intro__name">{profile.name}</h1>
          <p className="pf-intro__role">
            {profile.title} ·{' '}
            <span className="pf-intro__rotator" key={word}>
              {word}
            </span>
          </p>
          <p className="pf-intro__headline">{profile.headline}</p>
          <div className="pf-intro__ctas">
            <a className="pf-btn pf-btn--primary" href="#projects">
              See my work
            </a>
            <a className="pf-btn" href={`mailto:${profile.email}`}>
              Get in touch
            </a>
            {profile.resume ? (
              <a className="pf-btn" href={asset(profile.resume)} target="_blank" rel="noreferrer">
                Résumé (PDF)
              </a>
            ) : (
              <span className="pf-btn pf-btn--todo" title="Add public/resume.pdf and set profile.resume">
                Résumé (PDF) · add file
              </span>
            )}
          </div>
          <div className="pf-intro__meta">
            <span>{profile.location}</span>
            {profile.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                {l.label} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="pf-intro__photo">
          {profile.photo ? (
            <img src={asset(profile.photo)} alt={profile.name} />
          ) : (
            <Placeholder label={profile.initials} hint="Headshot → public/headshot.jpg" className="pf-avatar" />
          )}
        </div>
      </div>
    </header>
  );
}

function Stats() {
  return (
    <section className="pf-container pf-stats">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 80}>
          <div className="pf-stat">
            <div className="pf-stat__value">{s.value}</div>
            <div className="pf-stat__label">{s.label}</div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function SectionHead({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="pf-head">
      <div className="pf-head__kicker">{kicker}</div>
      <h2 className="pf-head__title">{title}</h2>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="pf-section">
      <div className="pf-container">
        <SectionHead kicker="About" title="Who you'd be hiring" />
        <div className="pf-about">
          <Reveal>
            <div className="pf-about__bio">
              {bio.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <aside className="pf-card pf-about__side">
              <div className="pf-label">Right now</div>
              <ul className="pf-list">
                {now.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
              <div className="pf-label">Education</div>
              <div className="pf-edu">
                <strong>{education.school}</strong>
                <span>{education.degree}</span>
                <span className="pf-dim">{education.period}</span>
                <div className="pf-chips">
                  {education.honors.map((h) => (
                    <span key={h} className="pf-chip pf-chip--accent">
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [idx, setIdx] = useState(0);
  const job = experience[idx];
  return (
    <section id="work" className="pf-section pf-section--alt">
      <div className="pf-container">
        <SectionHead kicker="Experience" title="Every layer of the stack" />
        <div className="pf-exp">
          <div className="pf-exp__tabs" role="tablist">
            {experience.map((j, i) => (
              <button
                key={j.company}
                role="tab"
                aria-selected={i === idx}
                className={`pf-exp__tab ${i === idx ? 'is-active' : ''}`}
                onClick={() => setIdx(i)}
              >
                <span className="pf-exp__company">{j.company}</span>
                <span className="pf-exp__period">{j.period}</span>
              </button>
            ))}
          </div>
          <div className="pf-card pf-exp__panel" role="tabpanel" key={job.company}>
            <div className="pf-exp__top">
              <h3>{job.company}</h3>
              <span className="pf-dim">{job.location}</span>
            </div>
            {job.blurb && <p className="pf-exp__blurb">{job.blurb}</p>}
            {job.roles.map((r) => (
              <div className="pf-role" key={r.title}>
                <div className="pf-role__head">
                  <strong>{r.title}</strong>
                  {r.note && <span className="pf-dim"> · {r.note}</span>}
                  <span className="pf-role__period">{r.period}</span>
                </div>
                {r.groups.map((g) => (
                  <div className="pf-group" key={g.label}>
                    <div className="pf-group__label">
                      {g.label}
                      {g.stack && <span> · {g.stack}</span>}
                    </div>
                    <ul className="pf-list">
                      {g.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const STATUS_LABEL: Record<Project['status'], string> = {
  live: 'Live demo',
  'case-study': 'Case study · write-up coming',
  'coming-soon': 'Placeholder',
};

function ProjectCard({ p }: { p: Project }) {
  const body = (
    <>
      <div className={`pf-proj__status pf-proj__status--${p.status}`}>
        {p.status === 'live' && <span className="pf-dot-live" />}
        {STATUS_LABEL[p.status]}
      </div>
      <h3 className="pf-proj__title">{p.title}</h3>
      <div className="pf-proj__tagline">{p.tagline}</div>
      <p className="pf-proj__summary">{p.summary}</p>
      {p.highlights && (
        <ul className="pf-proj__highlights">
          {p.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      )}
      <div className="pf-chips">
        {p.stack.map((s) => (
          <span key={s} className="pf-chip">
            {s}
          </span>
        ))}
      </div>
      {p.href && <div className="pf-proj__cta">Try it live →</div>}
      {p.links && (
        <div className="pf-proj__links">
          {p.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </>
  );
  const cls = `pf-card pf-proj ${p.status === 'live' ? 'pf-proj--live' : ''} ${
    p.status === 'coming-soon' ? 'pf-proj--todo' : ''
  }`;
  return p.href ? (
    <a className={cls} href={p.href}>
      {body}
    </a>
  ) : (
    <div className={cls}>{body}</div>
  );
}

function Projects() {
  return (
    <section id="projects" className="pf-section">
      <div className="pf-container">
        <SectionHead kicker="Projects" title="Things you can poke at" />
        <div className="pf-projects">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <ProjectCard p={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [hover, setHover] = useState<string | null>(null);
  return (
    <section id="skills" className="pf-section pf-section--alt">
      <div className="pf-container">
        <SectionHead kicker="Skills" title="The toolbox" />
        <div className="pf-skills">
          {skills.map((g) => (
            <div
              key={g.group}
              className={`pf-card pf-skill ${hover && hover !== g.group ? 'is-dim' : ''}`}
              onMouseEnter={() => setHover(g.group)}
              onMouseLeave={() => setHover(null)}
            >
              <div className="pf-label">{g.group}</div>
              <div className="pf-chips">
                {g.items.map((s) => (
                  <span key={s} className="pf-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Beyond() {
  return (
    <section id="beyond" className="pf-section">
      <div className="pf-container">
        <SectionHead kicker="Beyond the code" title={hosting.heading} />
        <div className="pf-beyond">
          <Reveal>
            <div>
              <p className="pf-lead">{hosting.intro}</p>
              <ul className="pf-list pf-list--check">
                {hosting.lessons.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
              <div className="pf-beyond__stats">
                {hosting.stats.map((s) => (
                  <div key={s.label} className={`pf-mini ${s.value ? '' : 'pf-mini--todo'}`}>
                    <div className="pf-mini__value">{s.value ?? '—'}</div>
                    <div className="pf-mini__label">{s.label}</div>
                  </div>
                ))}
              </div>
              {hosting.quote ? (
                <blockquote className="pf-quote">
                  “{hosting.quote.text}”<cite>{hosting.quote.author}</cite>
                </blockquote>
              ) : (
                <Placeholder label="Guest review quote" hint="hosting.quote in content.ts" className="pf-ph-quote" />
              )}
              {hosting.listings.length > 0 && (
                <div className="pf-intro__ctas">
                  {hosting.listings.map((l) => (
                    <a key={l.href} className="pf-btn" href={l.href} target="_blank" rel="noreferrer">
                      {l.label} on Airbnb ↗
                    </a>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="pf-gallery">
              {hosting.photos.map((src, i) =>
                src ? (
                  <img key={i} src={asset(src)} alt={`Airbnb listing photo ${i + 1}`} />
                ) : (
                  <Placeholder key={i} label={`Listing photo ${i + 1}`} hint="public/airbnb/" />
                ),
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="pf-section pf-contact">
      <div className="pf-container pf-contact__inner">
        <div className="pf-head__kicker">Contact</div>
        <h2 className="pf-contact__title">Let's build something.</h2>
        <p className="pf-lead">{profile.openTo} The fastest way to reach me is email.</p>
        <div className="pf-intro__ctas pf-contact__ctas">
          <a className="pf-btn pf-btn--primary" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <CopyEmail />
          {profile.links.map((l) => (
            <a key={l.href} className="pf-btn" href={l.href} target="_blank" rel="noreferrer">
              {l.label} ↗
            </a>
          ))}
        </div>
      </div>
      <footer className="pf-footer">
        © {new Date().getFullYear()} {profile.name} · Built with React + TypeScript ·{' '}
        <a href="https://github.com/ItsMena/mena-abdelmalak-showcase" target="_blank" rel="noreferrer">
          Source
        </a>
      </footer>
    </section>
  );
}

export default function Home() {
  return (
    <div className="pf">
      <Nav />
      <Intro />
      <Stats />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Beyond />
      <Contact />
    </div>
  );
}
