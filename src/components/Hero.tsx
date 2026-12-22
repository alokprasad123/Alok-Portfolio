import { useEffect, useState } from 'react';
import { ArrowDown, Download } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { GitHubMark, LinkedInMark } from './BrandIcons';
import { SafeImage } from './SafeImage';
import profile from '../assets/alok-profile.jpg';


interface HeroProps {
  onOpenResume: () => void;
}

export function Hero({ onOpenResume }: HeroProps) {
  const [roleText, setRoleText] = useState(PORTFOLIO_DATA.roles[0]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let roleIndex = 0;
    let charIndex = PORTFOLIO_DATA.roles[0].length;
    let isDeleting = true;
    let timerId: number;

    const tick = () => {
      const currentRole = PORTFOLIO_DATA.roles[roleIndex];
      if (isDeleting) {
        charIndex -= 1;
        setRoleText(currentRole.slice(0, charIndex));
        if (charIndex <= 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % PORTFOLIO_DATA.roles.length;
          timerId = window.setTimeout(tick, 350);
          return;
        }
        timerId = window.setTimeout(tick, 40);
      } else {
        charIndex += 1;
        setRoleText(currentRole.slice(0, charIndex));
        if (charIndex >= currentRole.length) {
          isDeleting = true;
          timerId = window.setTimeout(tick, 1800);
          return;
        }
        timerId = window.setTimeout(tick, 75);
      }
    };

    timerId = window.setTimeout(tick, 1800);
    return () => window.clearTimeout(timerId);
  }, []);

  return (
    <section
      id="home"
      className="relative py-12 md:py-24 border-b border-outline-variant overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center self-start font-mono text-xs font-medium text-tertiary">
            <span>{PORTFOLIO_DATA.availability}</span>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="font-display text-[36px] leading-[42px] md:text-[56px] md:leading-[64px] tracking-[-0.02em] font-extrabold text-on-surface text-balance">
              {PORTFOLIO_DATA.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 min-h-9">
              <span className="font-headline text-xl md:text-2xl font-bold text-primary">
                {roleText}
                <span className="typing-cursor bg-tertiary ml-1" aria-hidden="true" />
              </span>
            </div>
            <p className="text-base md:text-lg leading-relaxed text-on-surface-variant max-w-2xl text-pretty">
              3rd Year B.Tech Computer Science &amp; Engineering student at Bansal Institute of
              Engineering &amp; Technology (BIET), Lucknow. Designing full-stack web platforms and
              practical machine learning systems built for production reliability.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-surface-high text-on-surface border border-outline-variant text-sm font-semibold transition-colors duration-150 hover:bg-surface-highest whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Download Resume</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-surface-container text-on-surface border border-outline-variant text-sm font-semibold transition-colors duration-150 hover:bg-surface-high whitespace-nowrap shrink-0"
            >
              <span>Contact Me</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={PORTFOLIO_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${PORTFOLIO_DATA.name} GitHub profile`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-surface-low border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <GitHubMark className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PORTFOLIO_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${PORTFOLIO_DATA.name} LinkedIn profile`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-surface-low border border-outline-variant text-on-surface-variant hover:text-secondary hover:border-secondary text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <LinkedInMark className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-md rounded-xl p-4 bg-surface-low border border-outline-variant">
            <div className="relative rounded-lg overflow-hidden aspect-square bg-surface-high">
              <SafeImage
                src={profile}
                alt={`Portrait of ${PORTFOLIO_DATA.name}, AI/ML Enthusiast and Full Stack Developer`}
                fallbackLabel={PORTFOLIO_DATA.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 px-1">
              <div className="min-w-0">
                <p className="font-headline text-base font-semibold text-on-surface truncate">
                  {PORTFOLIO_DATA.institutionShort}
                </p>
                <p className="font-mono text-xs text-on-surface-variant truncate">
                  {PORTFOLIO_DATA.degreeShort}
                </p>
              </div>
              <span className="font-mono text-xs font-medium text-primary whitespace-nowrap shrink-0">
                {PORTFOLIO_DATA.focusLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
