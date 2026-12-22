import { useState } from 'react';
import { FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ModalShell } from './ModalShell';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#contact', label: 'Contact' },
] as const;

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

export function Navbar({ isDark, onToggleTheme, onOpenResume }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-surface/85 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-md px-1 py-1 whitespace-nowrap shrink-0"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-primary-container text-on-primary-container font-mono text-[13px] font-medium">
              {PORTFOLIO_DATA.initials}
            </span>
            <span className="font-headline text-base font-semibold text-on-surface">
              {PORTFOLIO_DATA.name}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-semibold tracking-[0.015em] text-on-surface-variant hover:text-primary transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-container text-on-surface border border-outline-variant transition-colors duration-150 hover:bg-surface-high cursor-pointer shrink-0"
            >
              {isDark ? (
                <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-high transition-colors duration-150 cursor-pointer shrink-0"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <ModalShell
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        labelledBy="mobile-drawer-title"
        variant="drawer"
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-outline-variant">
          <h2 id="mobile-drawer-title" className="font-headline text-xl font-semibold text-on-surface">
            Navigation
          </h2>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md text-on-surface-variant hover:bg-surface-high transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
        <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setDrawerOpen(false)}
              className="px-4 py-2.5 rounded-md text-sm font-semibold text-on-surface hover:bg-surface-high transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-6 pt-4 border-t border-outline-variant">
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onOpenResume();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container text-sm font-semibold cursor-pointer"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>View Resume</span>
          </button>
        </div>
      </ModalShell>
    </>
  );
}
