import { ArrowUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-outline-variant bg-surface py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <span className="font-headline text-base font-semibold text-on-surface">
            {PORTFOLIO_DATA.name}
          </span>
          <p className="text-[13px] text-on-surface-variant">
            © {year} {PORTFOLIO_DATA.name}. Built with clean architecture.
          </p>
        </div>

        <nav
          aria-label="Footer quick navigation"
          className="flex flex-wrap items-center justify-center gap-5"
        >
          <a
            href="#about"
            className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            About
          </a>
          <a
            href="#skills"
            className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            Projects
          </a>
          <a
            href="#contact"
            className="text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            Contact
          </a>
        </nav>

        <a
          href="#home"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-surface-container border border-outline-variant text-xs font-semibold text-on-surface hover:bg-surface-high transition-colors whitespace-nowrap shrink-0"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Top</span>
        </a>
      </div>
    </footer>
  );
}
