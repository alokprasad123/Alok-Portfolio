import { Award, GraduationCap, Medal } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export function Credentials() {
  return (
    <>
      {/* Education & Achievements Split */}
      <section
        id="education"
        className="py-16 md:py-24 border-b border-outline-variant bg-surface-lowest"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Education Timeline */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium text-tertiary">04. Education</span>
              <h2 className="font-headline text-[28px] leading-[36px] md:text-[32px] md:leading-[40px] tracking-[-0.02em] font-bold text-on-surface">
                Academic Journey
              </h2>
            </div>

            <div className="flex flex-col gap-5">
              {PORTFOLIO_DATA.education.map((edu) => (
                <article
                  key={edu.degree}
                  className="p-6 rounded-lg bg-surface-container border border-outline-variant flex flex-col gap-3 h-full"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-primary">
                      {edu.period}
                    </span>
                    <GraduationCap className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    {edu.degree}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    {edu.institution}
                  </p>
                  <p className="font-mono text-xs leading-5 text-on-surface-variant pt-2 border-t border-outline-variant">
                    {edu.university} · {edu.score} · {edu.graduation}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div id="achievements" className="lg:col-span-6 flex flex-col gap-6 scroll-mt-20">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs font-medium text-tertiary">
                05. Achievements
              </span>
              <h2 className="font-headline text-[28px] leading-[36px] md:text-[32px] md:leading-[40px] tracking-[-0.02em] font-bold text-on-surface">
                Hackathons &amp; Recognition
              </h2>
            </div>

            <div className="flex flex-col gap-5">
              {PORTFOLIO_DATA.achievements.map((ach) => (
                <article
                  key={ach.title}
                  className="p-6 rounded-lg bg-surface-container border border-outline-variant flex flex-col gap-3 h-full"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-primary">
                      {ach.badge}
                    </span>
                    <Medal className="w-5 h-5 text-tertiary shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="font-headline text-xl font-semibold text-on-surface">
                    {ach.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-on-surface-variant">
                    {ach.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-16 md:py-24 border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="font-mono text-xs font-medium text-tertiary">
              06. Certifications
            </span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] font-bold text-on-surface text-balance">
              Verified Training &amp; Workshops
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PORTFOLIO_DATA.certifications.map((cert) => (
              <article
                key={cert.title}
                className="flex flex-col justify-between gap-4 p-6 rounded-lg bg-surface-low border border-outline-variant h-full"
              >
                <div className="flex flex-col gap-3">
                  <Award className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
                  <h3 className="font-headline text-base font-semibold text-on-surface">
                    {cert.title}
                  </h3>
                  <p className="text-[13px] leading-5 text-on-surface-variant">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
                <div className="pt-3 border-t border-outline-variant">
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      Verify Credential
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-on-surface-variant">
                      Credential link editable
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
