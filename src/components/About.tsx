import { BrainCircuit, Layers, Trophy } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

function PillarIcon({
  icon,
  tone,
}: {
  icon: 'layers' | 'neurology' | 'trophy';
  tone: 'primary' | 'secondary' | 'tertiary';
}) {
  const colorClass =
    tone === 'primary'
      ? 'text-primary'
      : tone === 'secondary'
        ? 'text-secondary'
        : 'text-tertiary';
  const className = `w-5 h-5 ${colorClass}`;

  if (icon === 'layers') return <Layers className={className} aria-hidden="true" />;
  if (icon === 'neurology') return <BrainCircuit className={className} aria-hidden="true" />;
  return <Trophy className={className} aria-hidden="true" />;
}

export function About() {
  return (
    <section id="about" className="py-16 md:py-24 border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-2">
          <span className="font-mono text-xs font-medium text-tertiary">01. About Me</span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] font-bold text-on-surface text-balance">
            Engineering systems where web architecture meets applied AI.
          </h2>
        </div>

        <div className="lg:col-span-7 flex flex-col gap-6">
          <p className="text-base md:text-lg leading-relaxed text-on-surface-variant max-w-2xl text-pretty">
            {PORTFOLIO_DATA.aboutLead}
          </p>
          <p className="text-[15px] leading-relaxed text-on-surface-variant max-w-2xl text-pretty">
            {PORTFOLIO_DATA.aboutBody}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 items-stretch">
            {PORTFOLIO_DATA.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="p-4 rounded-lg bg-surface-low border border-outline-variant flex flex-col gap-2 h-full"
              >
                <PillarIcon icon={pillar.icon} tone={pillar.tone} />
                <h3 className="font-headline text-base font-semibold text-on-surface">
                  {pillar.title}
                </h3>
                <p className="text-[13px] leading-5 text-on-surface-variant">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
