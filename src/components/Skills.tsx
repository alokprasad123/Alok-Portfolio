import { BrainCircuit, Database, Globe, Server, Terminal, Wrench } from 'lucide-react';
import { PORTFOLIO_DATA, type SkillGroup } from '../data/portfolioData';

function SkillIcon({ icon }: { icon: SkillGroup['icon'] }) {
  const cls = 'w-5 h-5 text-primary shrink-0';
  switch (icon) {
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'web':
      return <Globe className={cls} aria-hidden="true" />;
    case 'dns':
      return <Server className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'neurology':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case 'build':
      return <Wrench className={cls} aria-hidden="true" />;
  }
}

export function Skills() {
  return (
    <section
      id="skills"
      className="py-16 md:py-24 border-b border-outline-variant bg-surface-lowest"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-xs font-medium text-tertiary">
            02. Technical Skills
          </span>
          <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] font-bold text-on-surface text-balance">
            Core Engineering Stack
          </h2>
          <p className="text-[15px] leading-relaxed text-on-surface-variant">
            Technologies and frameworks applied across coursework, hackathons, and full-stack
            builds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PORTFOLIO_DATA.skills.map((group) => (
            <article
              key={group.category}
              className="flex flex-col gap-4 p-6 rounded-lg bg-surface-low border border-outline-variant h-full"
            >
              <header className="flex items-center gap-2.5">
                <SkillIcon icon={group.icon} />
                <h3 className="font-headline text-xl font-semibold text-on-surface">
                  {group.category}
                </h3>
              </header>
              <p className="font-mono text-[13px] leading-6 text-on-surface-variant">
                {group.items.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
