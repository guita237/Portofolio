'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLanguage } from '@/contexts/LanguageContext';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type Project = {
  key: string;
  tech: string[];
  link?: string;
  repo?: string;
  wip?: boolean;
};

// Screenshots: drop a file named <key>.png / .jpg / .webp into public/projects/
const featuredProjects: Project[] = [
  {
    key: 'minihrwork',
    tech: ['React', 'TypeScript', 'Express', 'MikroORM', 'PostgreSQL', 'Firebase Auth'],
    link: 'https://hrwork.guita.dev',
  },
  {
    key: 'fixkosten',
    tech: ['TypeScript', 'Node.js', 'PostgreSQL', 'Resend', 'Docker', 'GitHub Actions'],
    link: 'https://fixkosten.guita.dev',
    repo: 'https://github.com/guita237/fixkosten-app',
  },
  {
    key: 'thesis',
    tech: ['Python', 'Flask', 'PostgreSQL', 'RAG', 'GPT-4o', 'React'],
    link: 'https://thesis.guita.dev',
    repo: 'https://github.com/guita237/KI-Testcase',
  },
  {
    key: 'nhie',
    tech: ['React', 'TypeScript', 'Socket.IO', 'Express', 'PostgreSQL'],
    link: 'https://nhie.guita.dev',
    repo: 'https://github.com/guita237/NHIE-SocketIO',
  },
  {
    key: 'events',
    tech: ['TypeScript', 'Express', 'PostgreSQL', 'React'],
    link: 'https://events.guita.dev',
    repo: 'https://github.com/guita237/FWE',
  },
  {
    key: 'quiz',
    tech: ['Java', 'Spring Boot', 'Angular', 'MySQL'],
    link: 'https://quizz.guita.dev',
    repo: 'https://github.com/guita237/Quizz-Challenge',
  },
];

// Current main project, shown above the grid (private repo, no screenshot yet)
const currentProject: Project = {
  key: 'utg',
  tech: ['React Native', 'React Native Web', 'TypeScript', 'Node.js / Express', 'Resend', 'Docker', 'Nginx', 'Hetzner'],
  wip: true,
};

const moreProjects: Project[] = [
  {
    key: 'we3ve',
    tech: ['Flutter', 'Maestro', 'Express', 'MySQL'],
    link: 'https://diy.vcd.org/projekte/we3ve',
  },
];

const stack = [
  { label: 'systems', items: ['C++', 'Qt', 'OpenCV', 'Python', 'gcc / MSVC', 'CMake', 'Jenkins', 'SVN'] },
  { label: 'web', items: ['TypeScript', 'React', 'Next.js', 'Node.js / Express', 'Spring Boot', 'Angular'] },
  { label: 'data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'MikroORM'] },
  { label: 'infra', items: ['Docker', 'Nginx', 'Hetzner', 'GitHub Actions', 'Linux'] },
  { label: 'ai', items: ['LLM', 'RAG', 'Embeddings', 'Prompt Engineering'] },
];

const experiences = ['exp1', 'exp2'];
const educations = ['edu1', 'edu2'];
const spokenLanguages = ['french', 'german', 'english', 'ukrainian'];
const navItems = ['experience', 'projects', 'stack', 'education', 'contact'];

function hostOf(url: string) {
  return url.replace('https://', '').replace('http://', '');
}

function ProjectShot({ project, shot, title, placeholder }: {
  project: Project;
  shot?: string;
  title: string;
  placeholder: string;
}) {
  let address = project.key + '.local';
  if (project.link) {
    address = hostOf(project.link);
  }

  let content;
  if (shot) {
    content = (
      <Image
        src={shot}
        alt={title}
        fill
        sizes="(min-width: 1024px) 520px, 100vw"
        className="object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
    );
  } else {
    content = (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink-raised">
        <span className="text-lg font-semibold text-ink-soft">{title}</span>
        <span className="font-mono text-xs text-ink-faint">{placeholder}</span>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-ink-line bg-ink-bg">
      <div className="flex items-center gap-2 border-b border-ink-line px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-ink-line2" />
        <span className="h-2 w-2 rounded-full bg-ink-line2" />
        <span className="ml-2 truncate font-mono text-[11px] text-ink-faint">{address}</span>
      </div>
      <div className="relative aspect-[16/9] overflow-hidden">{content}</div>
    </div>
  );
}

export default function Portfolio({ shots }: { shots: Record<string, string> }) {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // Header border after scrolling
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Spotlight on the dot grid that follows the mouse in the hero
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) {
      return;
    }
    const onMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      hero.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    hero.addEventListener('mousemove', onMove);
    return () => hero.removeEventListener('mousemove', onMove);
  }, []);

  // GSAP animations (skipped when the user prefers reduced motion)
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.hero-label', { y: 16, opacity: 0, duration: 0.6 })
        .from('.hero-line', { yPercent: 110, duration: 0.9, stagger: 0.12 }, '-=0.3')
        .from('.hero-fade', { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.5')
        .from('.hero-grid', { opacity: 0, duration: 1.2 }, 0);

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((el) => {
        gsap.from(el, {
          y: 32,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('.reveal-group').forEach((group) => {
        gsap.from(group.querySelectorAll('.reveal-item'), {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: group, start: 'top 80%', once: true },
        });
      });

      gsap.fromTo('.timeline-progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true },
        }
      );
    });
    return () => mm.revert();
  }, []);

  function langButtonClass(lang: 'en' | 'de') {
    if (language === lang) {
      return 'text-ink-text';
    }
    return 'text-ink-faint hover:text-ink-muted';
  }

  let headerClass = 'fixed top-0 z-50 w-full border-b transition-colors duration-300 ';
  if (scrolled) {
    headerClass += 'border-ink-line bg-ink-bg/85 backdrop-blur-md';
  } else {
    headerClass += 'border-transparent bg-transparent';
  }

  let menuLabel = 'menu';
  if (menuOpen) {
    menuLabel = 'close';
  }

  return (
    <div ref={rootRef} className="min-h-screen bg-ink-bg font-sans text-ink-text antialiased selection:bg-accent/30">
      {/* Header */}
      <header className={headerClass}>
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-mono text-[15px]">
            guita<span className="text-accent">.dev</span>
          </a>
          <nav className="hidden items-center gap-7 font-mono text-[13px] md:flex">
            {navItems.map((item) => (
              <a key={item} href={`#${item}`} className="text-ink-muted transition-colors hover:text-ink-text">
                {t(`nav.${item}`)}
              </a>
            ))}
            <span className="flex gap-2 text-ink-faint">
              <button onClick={() => setLanguage('en')} className={langButtonClass('en')}>en</button>
              <span>|</span>
              <button onClick={() => setLanguage('de')} className={langButtonClass('de')}>de</button>
            </span>
          </nav>
          <button
            className="font-mono text-[13px] text-ink-muted md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
          >
            {menuLabel}
          </button>
        </div>
        {menuOpen && (
          <div className="border-t border-ink-line bg-ink-bg px-6 py-4 md:hidden">
            <div className="flex flex-col gap-3 font-mono text-sm">
              {navItems.map((item) => (
                <a key={item} href={`#${item}`} className="text-ink-muted" onClick={() => setMenuOpen(false)}>
                  {t(`nav.${item}`)}
                </a>
              ))}
              <span className="flex gap-3 pt-2 text-ink-faint">
                <button onClick={() => setLanguage('en')} className={langButtonClass('en')}>en</button>
                <span>|</span>
                <button onClick={() => setLanguage('de')} className={langButtonClass('de')}>de</button>
              </span>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero */}
        <section ref={heroRef} className="relative overflow-hidden">
          <div className="hero-grid dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-40 sm:pb-28 sm:pt-48">
            <p className="hero-label font-mono text-[13px] text-accent">{t('hero.label')}</p>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              <span className="block overflow-hidden pb-1"><span className="hero-line block">{t('hero.line1')}</span></span>
              <span className="block overflow-hidden pb-1"><span className="hero-line block font-medium text-ink-muted">{t('hero.line2')}</span></span>
              <span className="block overflow-hidden pb-1"><span className="hero-line block font-medium text-ink-muted">{t('hero.line3')}</span></span>
            </h1>
            <p className="hero-fade mt-6 max-w-xl text-[17px] leading-relaxed text-ink-muted">{t('hero.text')}</p>
            <div className="hero-fade mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="rounded-md bg-ink-text px-5 py-3 text-sm font-medium text-ink-bg transition-colors hover:bg-white">
                {t('hero.contact')}
              </a>
              <a href="/Lebenslauf.pdf" download="Guirauld_Tayon_CV" className="rounded-md border border-ink-line2 px-5 py-3 text-sm font-medium transition-colors hover:border-ink-muted">
                {t('hero.cv')}
              </a>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-5xl px-6">
          {/* Now */}
          <section className="reveal flex flex-wrap items-start justify-between gap-x-10 gap-y-4 rounded-xl border border-ink-line bg-ink-card p-7 sm:p-8">
            <div className="max-w-2xl flex-1">
              <p className="font-mono text-xs text-ink-faint">{t('section.now')}</p>
              <h2 className="mt-2 text-xl font-semibold">BvSys Bildverarbeitungssysteme</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{t('now.text')}</p>
            </div>
            <p className="font-mono text-[13px] text-ink-muted">{t('exp1.period')}</p>
          </section>

          {/* Experience */}
          <section id="experience" className="scroll-mt-24 pt-28">
            <p className="reveal font-mono text-xs text-ink-faint">{t('section.experience')}</p>
            <div className="timeline relative mt-8 pl-8">
              <div className="absolute bottom-2 left-[5px] top-2 w-px bg-ink-line" aria-hidden="true" />
              <div className="timeline-progress absolute bottom-2 left-[5px] top-2 w-px origin-top bg-accent" aria-hidden="true" />
              <div className="flex flex-col gap-12">
                {experiences.map((exp) => (
                  <article key={exp} className="reveal relative">
                    <span className="absolute -left-8 top-2 h-[11px] w-[11px] rounded-full border-2 border-accent bg-ink-bg" aria-hidden="true" />
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h3 className="text-lg font-semibold">{t(`${exp}.title`)}</h3>
                      <span className="font-mono text-[13px] text-ink-muted">{t(`${exp}.period`)}</span>
                    </div>
                    <p className="mt-1 text-[15px] text-accent">
                      {t(`${exp}.company`)} <span className="text-ink-faint">· {t(`${exp}.location`)}</span>
                    </p>
                    <ul className="mt-4 flex flex-col gap-2">
                      {[1, 2, 3, 4].map((n) => (
                        <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-ink-muted">
                          <span className="mt-[11px] h-px w-3 shrink-0 bg-ink-line2" aria-hidden="true" />
                          {t(`${exp}.point${n}`)}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="scroll-mt-24 pt-28">
            <p className="reveal font-mono text-xs text-ink-faint">{t('section.projects')}</p>

            {/* Current main project */}
            <article className="reveal mt-8 rounded-xl border border-accent/40 bg-ink-card p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-xs text-accent">{t('section.building')}</p>
                <span className="flex items-center gap-2 font-mono text-xs text-ink-muted">
                  <span className="pulse-dot h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                  {t('project.wip')}
                </span>
              </div>
              <h3 className="mt-3 text-2xl font-semibold">{t(`${currentProject.key}.title`)}</h3>
              <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-ink-muted">{t(`${currentProject.key}.description`)}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {[1, 2, 3, 4].map((n) => (
                  <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-ink-muted">
                    <span className="mt-[11px] h-px w-3 shrink-0 bg-ink-line2" aria-hidden="true" />
                    {t(`${currentProject.key}.point${n}`)}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-mono text-xs leading-relaxed text-accent">{currentProject.tech.join(' · ').toLowerCase()}</p>
            </article>

            <div className="reveal-group mt-5 grid gap-5 md:grid-cols-2">
              {featuredProjects.map((project) => (
                <article
                  key={project.key}
                  className="reveal-item group flex flex-col gap-5 rounded-xl border border-ink-line bg-ink-card p-5 transition-colors duration-300 hover:border-ink-line2 sm:p-6"
                >
                  <ProjectShot
                    project={project}
                    shot={shots[project.key]}
                    title={t(`${project.key}.title`)}
                    placeholder={t('project.noShot')}
                  />
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-semibold">{t(`${project.key}.title`)}</h3>
                    {project.wip && <span className="font-mono text-xs text-ink-faint">{t('project.wip')}</span>}
                  </div>
                  <p className="-mt-2 text-[15px] leading-relaxed text-ink-muted">{t(`${project.key}.description`)}</p>
                  <p className="font-mono text-xs leading-relaxed text-accent">{project.tech.join(' · ').toLowerCase()}</p>
                  <div className="mt-auto flex gap-5 font-mono text-[13px]">
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-ink-text underline-offset-4 hover:underline">
                        {t('project.live')} ↗
                      </a>
                    )}
                    {project.repo && (
                      <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-ink-muted underline-offset-4 hover:text-ink-text hover:underline">
                        {t('project.code')} ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>

            <p className="reveal mt-16 font-mono text-xs text-ink-faint">{t('section.moreProjects')}</p>
            <div className="reveal-group mt-4 flex flex-col">
              {moreProjects.map((project) => (
                <a
                  key={project.key}
                  href={project.link || project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reveal-item group grid gap-2 border-b border-ink-line py-5 sm:grid-cols-[200px_1fr_auto] sm:items-baseline sm:gap-6"
                >
                  <span className="font-semibold transition-colors group-hover:text-accent">{t(`${project.key}.title`)}</span>
                  <span className="text-[15px] text-ink-muted">{t(`${project.key}.description`)}</span>
                  <span className="font-mono text-xs text-ink-faint">{project.tech.join(' · ').toLowerCase()}</span>
                </a>
              ))}
            </div>
          </section>

          {/* Stack */}
          <section id="stack" className="scroll-mt-24 pt-28">
            <p className="reveal font-mono text-xs text-ink-faint">{t('section.stack')}</p>
            <div className="reveal-group mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {stack.map((group) => (
                <div key={group.label} className="reveal-item">
                  <p className="font-mono text-[13px] text-accent">{group.label}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-md border border-ink-line bg-ink-card px-2.5 py-1 text-[13px] text-ink-soft">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education + Languages */}
          <section id="education" className="scroll-mt-24 pt-28">
            <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
              <div>
                <p className="reveal font-mono text-xs text-ink-faint">{t('section.education')}</p>
                <div className="reveal-group mt-8 flex flex-col gap-4">
                  {educations.map((edu) => (
                    <article key={edu} className="reveal-item rounded-xl border border-ink-line bg-ink-card p-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h3 className="font-semibold">{t(`${edu}.degree`)}</h3>
                        <span className="font-mono text-[13px] text-ink-muted">{t(`${edu}.period`)}</span>
                      </div>
                      <p className="mt-1 text-[15px] text-accent">{t(`${edu}.school`)}</p>
                      <p className="mt-2 text-[15px] text-ink-muted">{t(`${edu}.detail`)}</p>
                    </article>
                  ))}
                </div>
              </div>

              <div>
                <p className="reveal font-mono text-xs text-ink-faint">{t('section.languages')}</p>
                <ul className="reveal-group mt-8 flex flex-col">
                  {spokenLanguages.map((lang) => (
                    <li key={lang} className="reveal-item flex items-baseline justify-between gap-4 border-b border-ink-line py-4">
                      <span className="font-medium">{t(`lang.${lang}`)}</span>
                      <span className="text-right text-sm text-ink-muted">{t(`lang.${lang}.level`)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="scroll-mt-24 pb-16 pt-32">
            <div className="reveal rounded-xl border border-ink-line bg-ink-card p-8 sm:p-12">
              <p className="font-mono text-xs text-ink-faint">{t('section.contact')}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{t('contact.title')}</h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-muted">{t('contact.text')}</p>
              <a
                href="mailto:noumboussitayon@gmail.com"
                className="mt-8 inline-block text-lg font-medium text-accent underline-offset-4 hover:underline sm:text-xl"
              >
                noumboussitayon@gmail.com
              </a>
              <div className="mt-8 flex flex-wrap gap-6 font-mono text-[13px]">
                <a href="https://github.com/guita237" target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-ink-text">github ↗</a>
                <a href="https://www.linkedin.com/in/guirauld-noumboussi-tayon-625687175/" target="_blank" rel="noopener noreferrer" className="text-ink-muted hover:text-ink-text">linkedin ↗</a>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-ink-line">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-4 px-6 py-8 font-mono text-xs text-ink-faint">
          <span>© {new Date().getFullYear()} Guirauld Tayon</span>
          <span>Bremen, DE</span>
        </div>
      </footer>
    </div>
  );
}
