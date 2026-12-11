import { useCallback, useEffect, useRef, useState } from 'react';
import './styles.css';
import { BackgroundAnimation } from './components/BackgroundAnimation';
import { ContactSection } from './components/ContactSection';
import { CursorSpotlight } from './components/CursorSpotlight';
import { LeetCodeShowcase } from './components/LeetCodeShowcase';
import { Preloader } from './components/Preloader';
import { SocialLinks } from './components/SocialLinks';
import TechText from './components/TechText';
import { achievements, profile, projects, skillGroups } from './data';

const sectionIds = ['home', 'about', 'leetcode', 'skills', 'projects', 'achievements', 'contact'];

const mindsetNotes = [
  'Consistency over hype',
  'Obsessed with craft',
  'Figure it out',
  'Small wins daily',
  'Keep it simple',
  'Stay curious',
];

const cardBase =
  'rounded-2xl border border-[var(--card-border)] bg-[image:var(--card-bg)] shadow-[var(--card-shadow)]';

const btnBase =
  'inline-flex items-center justify-center gap-1.5 min-h-[2.85rem] px-5 py-3 rounded-full border font-mono text-[0.84rem] font-medium transition-[transform,border-color,background,color] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[var(--text-silver)] focus-visible:outline-offset-[3px] max-[540px]:w-full';

const btnPrimary = `${btnBase} border-transparent bg-[image:var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-semibold hover:bg-[var(--btn-primary-hover)] hover:bg-none`;
const btnSecondary = `${btnBase} border-[var(--card-border-hover)] bg-[var(--pill-bg)] text-[var(--text-primary)] hover:border-[var(--accent-green)] hover:bg-[var(--pill-hover-bg)]`;
const btnGhost = `${btnBase} border-[var(--card-border)] bg-transparent text-[var(--text-muted)] hover:border-[var(--card-border-hover)] hover:text-[var(--text-primary)]`;

function App() {
  const [theme, setTheme] = useState<'night' | 'day'>(() => {
    if (typeof window === 'undefined') {
      return 'night';
    }
    return window.localStorage.getItem('portfolio-theme') === 'day' ? 'day' : 'night';
  });
  const [isLoading, setIsLoading] = useState(true);
  const [spotlightLit, setSpotlightLit] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (isLoading) {
      setSpotlightLit(false);
      return;
    }
    const timer = window.setTimeout(() => setSpotlightLit(true), 140);
    return () => window.clearTimeout(timer);
  }, [isLoading]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const routeEl = document.getElementById('console-route');
    const statusEl = document.getElementById('console-status');
    const sections = document.querySelectorAll('section[data-route]');
    const revealElements = document.querySelectorAll('.reveal');

    const routeObserver =
      routeEl && statusEl && sections.length > 0
        ? new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  const route = entry.target.getAttribute('data-route');
                  if (route) {
                    routeEl.textContent = route;
                    statusEl.textContent = `200 OK · ${Math.round(Math.random() * 14 + 6)}ms`;
                  }
                }
              });
            },
            { rootMargin: '-40% 0px -45% 0px', threshold: 0 },
          )
        : null;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    sections.forEach((section) => routeObserver?.observe(section));
    revealElements.forEach((element) => revealObserver.observe(element));

    return () => {
      routeObserver?.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const handleHeroMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) {
      return;
    }
    const rect = el.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 32;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 24;
    el.style.setProperty('--spot-x', `${x.toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${y.toFixed(1)}px`);
  };

  const handleHeroMouseLeave = () => {
    const el = heroRef.current;
    if (!el) {
      return;
    }
    el.style.setProperty('--spot-x', '0px');
    el.style.setProperty('--spot-y', '0px');
  };

  const handleNavPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const nav = navRef.current;
    if (!nav) {
      return;
    }
    const links = nav.querySelectorAll<HTMLAnchorElement>('a[data-nav-link]');
    links.forEach((link) => {
      const rect = link.getBoundingClientRect();
      link.style.setProperty('--nav-x', `${(event.clientX - rect.left).toFixed(1)}px`);
      link.style.setProperty('--nav-y', `${(event.clientY - rect.top).toFixed(1)}px`);
    });
  };

  const handleNavPointerLeave = () => {
    const nav = navRef.current;
    if (!nav) {
      return;
    }
    const links = nav.querySelectorAll<HTMLAnchorElement>('a[data-nav-link]');
    links.forEach((link) => {
      link.style.setProperty('--nav-x', '-999px');
      link.style.setProperty('--nav-y', '-999px');
    });
  };

  const isDay = theme === 'day';

  return (
    <>
      {isLoading && <Preloader onComplete={handleLoadComplete} theme={theme} />}

      <div className={`relative transition-opacity duration-700 ${isLoading ? 'opacity-35' : 'opacity-100'}`}>
        <BackgroundAnimation theme={theme} />
        <CursorSpotlight theme={theme} />

        <header
          className={`fixed inset-x-0 top-0 z-[100] font-mono text-xs text-[var(--text-muted)] transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300 ${
            isScrolled
              ? 'border-b border-[var(--nav-border-scrolled)] bg-[var(--nav-bg-scrolled)] shadow-[0_12px_40px_rgba(0,0,0,0.18)] backdrop-blur-xl'
              : 'border-b border-transparent bg-transparent backdrop-blur-none'
          }`}
        >
          <div className="mx-auto flex w-[min(1240px,calc(100%-2.5rem))] items-center justify-between gap-4 py-[11px] max-[820px]:flex-wrap max-[820px]:gap-2.5 max-[820px]:py-2.5">
            <div className="flex min-w-0 items-center gap-[18px]">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--pill-bg)] px-2.5 py-[5px] max-[1100px]:hidden">
                <span className="h-[7px] w-[7px] animate-[blink_2.4s_ease-in-out_infinite] rounded-full bg-[var(--accent-green)] shadow-[0_0_8px_var(--accent-green)]" />
                <span className="font-semibold text-[var(--text-primary)]">GET</span>
                <span className="text-[var(--text-silver)]" id="console-route">
                  /home
                </span>
                <span className="inline-block w-[7px] animate-[caret_1s_steps(2)_infinite] bg-[var(--text-silver)]">
                  &nbsp;
                </span>
              </div>

              <a
                className="flex shrink-0 items-center gap-[11px] rounded focus-visible:outline-2 focus-visible:outline-[var(--text-silver)] focus-visible:outline-offset-[3px]"
                href="#home"
                aria-label="Go to home section"
              >
                <span>
                  <strong className="block font-display text-[15.5px] font-bold uppercase tracking-[0.08em] text-[var(--text-primary)]">
                    GOWTHAM D
                  </strong>
                  <small className="block font-mono text-[11px] text-[var(--text-muted)]">portfolio.build</small>
                </span>
              </a>
            </div>

            <nav
              ref={navRef}
              onPointerMove={handleNavPointerMove}
              onPointerLeave={handleNavPointerLeave}
              className="flex flex-wrap justify-end gap-1 max-[820px]:w-full max-[820px]:flex-nowrap max-[820px]:justify-start max-[820px]:overflow-x-auto max-[820px]:pb-0.5"
              aria-label="Primary"
            >
              {sectionIds.map((id) => (
                <a
                  key={id}
                  data-nav-link
                  href={`#${id}`}
                  className="nav-spot-link rounded-lg px-[11px] py-[7px] font-mono text-xs font-bold uppercase tracking-[0.08em] focus-visible:outline-2 focus-visible:outline-[var(--text-silver)] focus-visible:outline-offset-[3px]"
                >
                  <span className="nav-spot-text">
                    <span className="mr-0.5 opacity-50">/</span>
                    {id}
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3 max-[820px]:ml-auto">
              <span
                className="whitespace-nowrap text-[11.5px] text-[var(--accent-green)] max-[1100px]:hidden max-[820px]:inline-block"
                id="console-status"
              >
                200 OK · 12ms
              </span>

              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === 'night' ? 'day' : 'night'))}
                aria-label={isDay ? 'Switch to night mode' : 'Switch to day mode'}
                title={isDay ? 'Switch to Night Mode' : 'Switch to Day Mode'}
                className="grid h-8 w-8 cursor-pointer place-items-center rounded-full border border-[var(--card-border)] bg-[var(--pill-bg)] text-[var(--text-silver)] transition-[border-color,color,background,transform] duration-200 hover:scale-105 hover:border-[var(--accent-green)] hover:bg-[var(--pill-hover-bg)] hover:text-[var(--accent-green)]"
              >
                {isDay ? (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>

        <section
          ref={heroRef}
          data-lit={spotlightLit}
          className="group relative z-[2] flex min-h-[100svh] w-full items-center overflow-hidden border-b border-[var(--divider-soft)] bg-transparent pt-[112px] pb-16 max-[820px]:items-end max-[820px]:pt-[140px] max-[820px]:pb-[72px]"
          id="home"
          data-route="/home"
          onMouseMove={handleHeroMouseMove}
          onMouseLeave={handleHeroMouseLeave}
          style={{ ['--spot-x' as string]: '0px', ['--spot-y' as string]: '0px' }}
        >
          {/* Portrait Stage (Right side) */}
          <div
            className="pointer-events-none absolute top-[78px] right-[2%] z-[2] flex h-[min(74svh,580px)] w-[min(600px,44vw)] items-start justify-center max-[980px]:right-0 max-[980px]:w-[min(480px,46vw)] max-[820px]:top-16 max-[820px]:right-auto max-[820px]:left-1/2 max-[820px]:h-[52svh] max-[820px]:w-[min(410px,88vw)] max-[820px]:-translate-x-1/2"
            aria-hidden="true"
          >
            {/* Overhead conical spotlight beam */}
            <div
              className={`absolute -top-[14%] left-1/2 h-[112%] w-[120%] [transform:translate(calc(-50%+var(--spot-x)*0.45),var(--spot-y))_scale(0.9)] opacity-0 blur-[28px] transition-[opacity,transform] duration-[2200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[lit=true]:[transform:translate(calc(-50%+var(--spot-x)*0.45),var(--spot-y))_scale(1)] group-data-[lit=true]:opacity-100 ${
                isDay
                  ? 'bg-[conic-gradient(from_164deg_at_50%_2%,transparent_0deg,rgba(37,99,235,0.12)_14deg,rgba(15,23,42,0.06)_26deg,transparent_42deg)]'
                  : 'bg-[conic-gradient(from_164deg_at_50%_2%,transparent_0deg,rgba(232,238,248,0.13)_14deg,rgba(210,218,232,0.06)_26deg,transparent_42deg)]'
              }`}
            />

            {/* Soft circular studio spotlight */}
            <div
              className={`absolute top-[12%] left-1/2 h-[min(540px,48vw)] w-[min(540px,48vw)] [transform:translate(calc(-50%+var(--spot-x)),var(--spot-y))_scale(0.76)] rounded-full opacity-0 blur-[36px] transition-[opacity,transform] duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[lit=true]:[transform:translate(calc(-50%+var(--spot-x)),var(--spot-y))_scale(1)] group-data-[lit=true]:opacity-100 ${
                isDay
                  ? 'bg-[radial-gradient(circle,rgba(37,99,235,0.16)_0%,rgba(15,23,42,0.08)_38%,transparent_76%)]'
                  : 'bg-[radial-gradient(circle,rgba(241,245,252,0.28)_0%,rgba(196,204,218,0.13)_36%,rgba(90,98,112,0.04)_62%,transparent_76%)]'
              }`}
            />

            {/* Rim highlight behind shoulders */}
            <div
              className={`absolute bottom-[10%] left-1/2 h-[62%] w-[72%] -translate-x-1/2 scale-[0.88] rounded-full opacity-0 blur-[44px] transition-[opacity,transform] delay-200 duration-[2400ms] ease-out group-data-[lit=true]:scale-100 group-data-[lit=true]:opacity-90 ${
                isDay
                  ? 'bg-[radial-gradient(circle,rgba(15,23,42,0.12)_0%,transparent_66%)]'
                  : 'bg-[radial-gradient(circle,rgba(255,255,255,0.16)_0%,transparent_66%)]'
              }`}
            />

            <img
              src="/portrait.png"
              alt="Gowtham D"
              loading="eager"
              decoding="async"
              className={`relative z-[2] max-h-full w-auto max-w-full translate-y-[18px] scale-[0.985] object-contain object-top [mask-image:linear-gradient(to_bottom,black_74%,transparent_100%)] transition-[filter,opacity,transform] duration-[2000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[lit=true]:translate-y-0 group-data-[lit=true]:scale-100 group-data-[lit=true]:opacity-100 max-[820px]:max-h-[52svh] ${
                isDay
                  ? 'opacity-0 brightness-[0.85] drop-shadow-[0_24px_45px_rgba(15,23,42,0.22)] group-data-[lit=true]:brightness-100 group-data-[lit=true]:contrast-[1.02]'
                  : 'opacity-[0.18] brightness-[0.28] contrast-[1.08] saturate-[0.85] drop-shadow-[0_28px_60px_rgba(0,0,0,0.85)] group-data-[lit=true]:brightness-100 group-data-[lit=true]:contrast-[1.03] group-data-[lit=true]:saturate-[0.98] group-data-[lit=true]:drop-shadow-[0_28px_60px_rgba(0,0,0,0.9)]'
              }`}
            />
          </div>

          {/* Mobile readability scrim */}
          <div
            className={`pointer-events-none absolute inset-0 z-[3] hidden max-[820px]:block ${
              isDay
                ? 'bg-[linear-gradient(to_bottom,rgba(246,247,249,0.06)_12%,rgba(246,247,249,0.82)_54%,rgba(246,247,249,0.97)_76%)]'
                : 'bg-[linear-gradient(to_bottom,rgba(0,0,0,0.06)_12%,rgba(0,0,0,0.78)_54%,rgba(0,0,0,0.96)_76%)]'
            }`}
            aria-hidden="true"
          />

          {/* Left-side minimalist typography */}
          <div className="relative z-[5] mx-auto w-[min(1220px,calc(100%-2.5rem))]">
            <div className="max-w-[760px] text-left max-[980px]:max-w-[540px] max-[820px]:max-w-full">
              <p className="m-0 mb-2 translate-y-3.5 font-mono text-[0.78rem] uppercase tracking-[0.22em] text-[var(--accent-green)] opacity-0 transition-[opacity,transform] delay-200 duration-700 group-data-[lit=true]:translate-y-0 group-data-[lit=true]:opacity-100">
                Software Developer · AI Enthusiast
              </p>

              <p className="m-0 mb-0.5 translate-y-3.5 font-display text-[clamp(0.78rem,2.2vw,0.90rem)] font-medium tracking-[0.04em] text-[var(--text-heading)] opacity-0 transition-[opacity,transform] delay-[240ms] duration-700 group-data-[lit=true]:translate-y-0 group-data-[lit=true]:opacity-100">
                Hi, I<span className="text-[var(--accent-green)]">&apos;</span>m
              </p>

              <div className="relative -ml-[4%] h-[175px] w-[106%] opacity-0 transition-opacity duration-200 group-data-[lit=true]:opacity-100 sm:h-[210px] lg:h-[150px]">
                <h1 className="sr-only">GOWTHAM D</h1>
                {spotlightLit && (
                  <TechText
                    text="GOWTHAM D"
                    fontFamily='"Cal Sans", sans-serif'
                    fontWeight={400}
                    fontSize={210}
                    reveal="letter"
                    dashLength={4}
                    dashGap={2}
                    specks={15}
                    intro="type"
                    introDuration={1.7}
                    clickKick
                    guides={false}
                    letterSpacing={-0.02}
                    accentColor={isDay ? '#475569' : '#d7dde7'}
                    charColors={{ 8: '#2563EB' }}
                    reach={200}
                    softness={0.7}
                    lineStyle="dashed"
                    strokeWidth={1.5}
                    speed={1}
                    bounce={0.4}
                    selection
                    labels
                    color={isDay ? '#0f172a' : '#f3f5f8'}
                    align="left"
                    draggable
                    sweep={false}
                  />
                )}
              </div>

              <p className="mt-6 mb-0 max-w-[44ch] translate-y-3.5 text-[1.04rem] leading-[1.7] text-[var(--text-muted)] opacity-0 transition-[opacity,transform] delay-[420ms] duration-900 group-data-[lit=true]:translate-y-0 group-data-[lit=true]:opacity-100">
                I build meaningful digital solutions through clean code, thoughtful design, and modern technologies.
                Focused on building scalable applications that solve real-world problems.
              </p>

              <div className="mt-7 flex translate-y-3.5 flex-wrap gap-3 opacity-0 transition-[opacity,transform] delay-[550ms] duration-900 group-data-[lit=true]:translate-y-0 group-data-[lit=true]:opacity-100 max-[540px]:flex-col">
                <a className={btnPrimary} href={`mailto:${profile.contact.email}`}>
                  Email Me
                </a>
                <a className={btnSecondary} href="#projects">
                  View Projects
                </a>
                <a className={btnGhost} href={profile.contact.resume} target="_blank" rel="noreferrer">
                  Resume ↗
                </a>
              </div>

              <SocialLinks
                github={profile.contact.github}
                linkedin={profile.contact.linkedin}
                leetcode={profile.contact.leetcode}
                instagram={profile.contact.instagram}
                className="mt-5 translate-y-3.5 opacity-0 transition-[opacity,transform] delay-[610ms] duration-900 group-data-[lit=true]:translate-y-0 group-data-[lit=true]:opacity-100"
              />

              <div
                className="mt-9 grid translate-y-3.5 grid-cols-4 gap-5 border-t border-[var(--divider-soft)] pt-6 opacity-0 transition-[opacity,transform] delay-[680ms] duration-900 group-data-[lit=true]:translate-y-0 group-data-[lit=true]:opacity-100 max-[980px]:grid-cols-2 max-[980px]:gap-4"
                aria-label="Key highlights"
              >
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <strong className="block font-display text-[1.15rem] font-semibold text-[var(--text-primary)]">
                      {stat.value}
                    </strong>
                    <span className="mt-1 block font-mono text-[0.72rem] text-[var(--text-muted)]">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <a
            className="absolute bottom-[22px] left-1/2 z-[6] inline-flex -translate-x-1/2 flex-col items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text-primary)] max-[540px]:hidden"
            href="#about"
            aria-label="Scroll to about section"
          >
            <span
              className="h-[26px] w-px animate-[scrollPulse_2s_ease-in-out_infinite] bg-[linear-gradient(to_bottom,var(--text-silver),transparent)]"
              aria-hidden="true"
            />
          </a>
        </section>

        <main className="relative z-[2] mx-auto mb-16 w-[min(1180px,calc(100%-2.5rem))]">
          {/* ABOUT */}
          <section
            className="grid scroll-mt-16 grid-cols-[0.95fr_1.05fr] items-start gap-9 py-24 max-[820px]:grid-cols-1 max-[820px]:py-[72px]"
            id="about"
            data-route="/about"
          >
            <div className="reveal flex min-w-0 flex-col">
              <p className="m-0 mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-green)] before:h-px before:w-5 before:bg-[var(--accent-green)] before:content-['']">
                about
              </p>
              <h2 className="m-0 mb-[18px] max-w-[640px] font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-semibold leading-[1.15] text-[var(--text-heading)]">
                Focused on solving real problems with practical engineering.
              </h2>
              <p className="m-0 mb-6 text-base leading-[1.75] text-[var(--text-muted)]">{profile.intro}</p>

              <div
                className="overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
                aria-label="Personal mindset highlights"
              >
                <div className="flex w-max animate-[marquee_26s_linear_infinite] items-center hover:[animation-play-state:paused]">
                  {[...mindsetNotes, ...mindsetNotes].map((note, idx) => (
                    <span
                      key={`${note}-${idx}`}
                      className="inline-flex items-center gap-7 pr-7 font-display text-2xl font-medium tracking-[-0.01em] whitespace-nowrap text-[var(--text-silver)] sm:text-[1.75rem]"
                    >
                      <span>{note}</span>
                      <span className="text-sm text-[var(--accent-green)]" aria-hidden="true">
                        ◆
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="reveal delay-100 flex min-w-0 flex-col gap-4">
              <div data-spotlight-card className={`${cardBase} p-6 text-left sm:p-7`}>
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--divider-soft)] pb-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[var(--text-silver)]">
                    // education
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span className="rounded-full border border-[var(--card-border-hover)] bg-[var(--pill-bg)] px-2.5 py-0.5 text-[var(--text-silver)]">
                      {profile.education.year}
                    </span>
                    <span className="rounded-full border border-[rgba(var(--accent-green-rgb),0.28)] bg-[rgba(var(--accent-green-rgb),0.1)] px-2.5 py-0.5 font-semibold text-[var(--accent-green)]">
                      CGPA {profile.education.cgpa}
                    </span>
                  </div>
                </div>

                <div className="border-b border-[var(--divider-soft)] pb-5">
                  <h3 className="m-0 font-display text-xl font-semibold text-[var(--text-primary)]">
                    {profile.education.college}
                  </h3>
                  <p className="mt-1.5 mb-1 text-[0.98rem] text-[var(--text-silver)]">{profile.education.degree}</p>
                  <span className="font-mono text-xs text-[var(--text-muted)]">{profile.education.location}</span>
                </div>

                <div className="pt-5">
                  <p className="m-0 mb-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--text-muted)]">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Data Structures & Algorithms',
                      'DBMS',
                      'Operating Systems',
                      'Computer Networks',
                      'Software Engineering',
                    ].map((course) => (
                      <span
                        key={course}
                        className="inline-flex items-center rounded-[7px] border border-[var(--card-border)] bg-[var(--chip-bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-silver)]"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3 Focus Pillars */}
              <div className="grid grid-cols-3 gap-2.5 max-[560px]:grid-cols-1">
                {[
                  { num: '01', title: 'Backend APIs', sub: 'Spring Boot · Node' },
                  { num: '02', title: 'Applied AI', sub: 'Gemini · Whisper · CV' },
                  { num: '03', title: 'DSA Practice', sub: `${profile.stats[0].value} Solved` },
                ].map((pillar) => (
                  <div
                    key={pillar.num}
                    data-spotlight-card
                    className="rounded-xl border border-[var(--card-border)] bg-[image:var(--card-bg)] px-3.5 py-3 shadow-[var(--card-shadow)]"
                  >
                    <span className="font-mono text-[10.5px] font-semibold text-[var(--accent-green)]">
                      {pillar.num}
                    </span>
                    <strong className="mt-0.5 block font-display text-sm font-semibold text-[var(--text-primary)]">
                      {pillar.title}
                    </strong>
                    <span className="mt-0.5 block font-mono text-[11px] text-[var(--text-muted)]">{pillar.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <LeetCodeShowcase profileUrl={profile.contact.leetcode} />

          {/* SKILLS */}
          <section className="scroll-mt-16 py-24 max-[820px]:py-[72px]" id="skills" data-route="/skills">
            <div className="reveal">
              <p className="m-0 mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-green)] before:h-px before:w-5 before:bg-[var(--accent-green)] before:content-['']">
                skills
              </p>
              <h2 className="m-0 mb-10 max-w-[700px] font-display text-[clamp(2.1rem,3.8vw,3.1rem)] font-semibold leading-[1.12] text-[var(--text-heading)]">
                The stack I reach for, grouped by the job it does.
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-5 max-[700px]:grid-cols-1">
              {skillGroups.map((group, index) => (
                <article
                  data-spotlight-card
                  className={`${cardBase} reveal p-6 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[var(--card-border-hover)] sm:p-7`}
                  style={{ transitionDelay: `${index * 60}ms` }}
                  key={group.title}
                >
                  <div className="mb-4 flex items-baseline justify-between gap-3">
                    <h3 className="m-0 font-display text-xl font-semibold text-[var(--text-primary)] sm:text-[1.35rem]">
                      {group.title}
                    </h3>
                    <span className="font-mono text-sm font-semibold tracking-[0.06em] text-[var(--accent-green)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-[0.55rem]">
                    {group.items.map((item) => (
                      <span
                        className="inline-flex min-h-8 items-center rounded-[7px] border border-[var(--card-border)] bg-[var(--chip-bg)] px-[0.72rem] py-[0.3rem] font-mono text-[0.8rem] text-[var(--text-silver)]"
                        key={item}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section className="scroll-mt-16 py-24 max-[820px]:py-[72px]" id="projects" data-route="/projects">
            <div className="reveal">
              <p className="m-0 mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-green)] before:h-px before:w-5 before:bg-[var(--accent-green)] before:content-['']">
                projects
              </p>
              <h2 className="m-0 mb-9 max-w-[640px] font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-semibold leading-[1.15] text-[var(--text-heading)]">
                Three builds that show full-stack execution and applied AI thinking.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6">
              {projects.map((project, index) => (
                <article
                  data-spotlight-card
                  className={`${cardBase} reveal p-6 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[var(--card-border-hover)] sm:p-8`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                  key={project.name}
                >
                  <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[var(--divider-soft)] pb-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono text-sm font-semibold text-[var(--accent-green)]">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[var(--text-muted)] opacity-35" aria-hidden="true">
                        /
                      </span>
                      <p className="m-0 font-mono text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                        {project.tag}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="font-semibold text-[var(--accent-green)]">GET</span>
                        <span className="text-[var(--text-muted)]">
                          /projects/{project.name.toLowerCase().replace(/\s+/g, '-')}
                        </span>
                      </div>
                      <span className="whitespace-nowrap rounded-full border border-[rgba(var(--accent-green-rgb),0.28)] bg-[rgba(var(--accent-green-rgb),0.1)] px-[9px] py-[3px] font-mono text-[11px] text-[var(--accent-green)]">
                        shipped
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-10">
                    <div>
                      <h3 className="mt-0 mb-3 font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-[1.7rem]">
                        {project.name}
                      </h3>
                      <p className="mt-0 mb-5 text-[0.98rem] leading-[1.75] text-[var(--text-muted)]">
                        {project.summary}
                      </p>
                      <div className="flex flex-wrap gap-[0.55rem]">
                        {project.stack.map((item) => (
                          <span
                            className="inline-flex min-h-8 items-center rounded-[7px] border border-[var(--card-border-hover)] bg-[var(--chip-accent-bg)] px-[0.72rem] py-[0.3rem] font-mono text-[0.8rem] text-[var(--text-primary)]"
                            key={item}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    <ul className="m-0 list-none space-y-3 rounded-xl border border-[var(--card-border)] bg-[var(--card-inner-bg)] p-5 text-[0.96rem] leading-[1.72] text-[var(--text-silver)]">
                      {project.highlights.map((point) => (
                        <li
                          key={point}
                          className="relative pl-[1.35rem] before:absolute before:left-0 before:text-[var(--accent-green)] before:content-['→']"
                        >
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* ACHIEVEMENTS */}
          <section className="scroll-mt-16 py-24 max-[820px]:py-[72px]" id="achievements" data-route="/achievements">
            <div className="reveal">
              <p className="m-0 mb-3 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-green)] before:h-px before:w-5 before:bg-[var(--accent-green)] before:content-['']">
                achievements
              </p>
              <h2 className="m-0 mb-10 max-w-[640px] font-display text-[clamp(1.85rem,3.4vw,2.7rem)] font-semibold leading-[1.15] text-[var(--text-heading)]">
                Hackathon highlights &amp; competitive recognition.
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-5 max-[760px]:grid-cols-1">
              {achievements.map((item, index) => (
                <article
                  key={item.project}
                  data-spotlight-card
                  className={`${cardBase} reveal flex flex-col justify-between p-6 transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-[var(--card-border-hover)] sm:p-7`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--divider-soft)] pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-sm font-semibold text-[var(--accent-green)]">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-[0.06em] text-[var(--text-muted)]">
                          {item.event}
                        </span>
                      </div>
                      <span className="whitespace-nowrap rounded-full border border-[rgba(var(--accent-green-rgb),0.28)] bg-[rgba(var(--accent-green-rgb),0.1)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent-green)]">
                        {item.status}
                      </span>
                    </div>

                    <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="m-0 font-display text-2xl font-semibold text-[var(--text-primary)]">
                        {item.project}
                      </h3>
                      <span className="font-mono text-xs text-[var(--text-muted)]">{item.team}</span>
                    </div>

                    <p className="mt-0 mb-5 text-[0.96rem] leading-[1.72] text-[var(--text-muted)]">{item.summary}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex min-h-8 items-center rounded-[7px] border border-[var(--card-border)] bg-[var(--chip-bg)] px-2.5 py-1 font-mono text-xs text-[var(--text-silver)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <ContactSection
            email={profile.contact.email}
            github={profile.contact.github}
            linkedin={profile.contact.linkedin}
            leetcode={profile.contact.leetcode}
            instagram={profile.contact.instagram}
            calendly={profile.contact.calendly}
          />
        </main>

        <footer className="relative z-[2] flex flex-wrap items-center justify-center gap-3.5 border-t border-[var(--divider-soft)] px-5 pt-7 pb-10 text-center font-mono text-[11.5px] text-[var(--text-muted)]">
          <span>// end of response · thanks for reading</span>
          <button
            type="button"
            className="cursor-pointer rounded-full border border-[var(--card-border)] bg-transparent px-[11px] py-1 font-mono text-[11px] text-[var(--text-muted)] transition-[color,border-color] duration-200 hover:border-[var(--card-border-hover)] hover:text-[var(--text-primary)]"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setIsLoading(true);
            }}
          >
            replay intro
          </button>
        </footer>
      </div>
    </>
  );
}

export default App;
