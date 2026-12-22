import { useState } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ModalShell } from './ModalShell';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const [printReady, setPrintReady] = useState(false);
  const [actionNote, setActionNote] = useState<string | null>(null);

  const handleClose = () => {
    setActionNote(null);
    onClose();
  };

  const handleDownloadPdf = () => {
    if (PORTFOLIO_DATA.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = PORTFOLIO_DATA.resumePdfUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.download = `${PORTFOLIO_DATA.name.replace(/\s+/g, '_')}_Resume.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setActionNote('Opened your configured resume PDF.');
      return;
    }
    setActionNote(
      'Print dialog opened. Choose "Save as PDF" to export a copy of this structured resume.'
    );
    window.print();
  };

  const handleTogglePrintView = () => {
    setPrintReady((prev) => {
      const next = !prev;
      setActionNote(
        next
          ? 'Print-ready sheet framing enabled. Use your browser print shortcut or Download PDF to save.'
          : null
      );
      return next;
    });
  };

  const allSkills = PORTFOLIO_DATA.skills.flatMap((group) => group.items);
  const uniqueSkills = Array.from(new Set(allSkills)).join(' · ');

  return (
    <ModalShell
      open={open}
      onClose={handleClose}
      labelledBy="resume-modal-title"
      maxWidthClass="max-w-3xl"
    >
      <header className="flex items-start justify-between gap-4 p-6 border-b border-outline-variant">
        <div className="flex flex-col gap-1">
          <h2 id="resume-modal-title" className="font-headline text-2xl font-bold text-on-surface">
            Resume Preview — {PORTFOLIO_DATA.name}
          </h2>
          <p className="text-[13px] text-on-surface-variant">
            Structured summary ready to print or save as PDF. Configure{' '}
            <code className="font-mono text-xs">resumePdfUrl</code> to embed a custom PDF file.
          </p>
        </div>
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close resume preview"
          className="inline-flex items-center justify-center w-9 h-9 rounded-md text-on-surface-variant hover:bg-surface-high transition-colors shrink-0 cursor-pointer"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </header>

      <div className="overflow-y-auto flex-1 bg-surface-lowest">
        <div
          id="printable-resume"
          className={`p-6 md:p-8 flex flex-col gap-6 ${
            printReady ? 'ring-2 ring-primary rounded-lg m-4' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-outline-variant">
            <div className="flex flex-col gap-1">
              <h3 className="font-headline text-2xl font-bold text-on-surface">
                {PORTFOLIO_DATA.name}
              </h3>
              <p className="font-mono text-xs text-primary">
                AI/ML Enthusiast | Full Stack Developer | CSE Student
              </p>
            </div>
            <div className="flex flex-col sm:items-end gap-1">
              <span className="text-[13px] text-on-surface-variant">
                {PORTFOLIO_DATA.institutionShort} · {PORTFOLIO_DATA.degreeShort}
              </span>
              <span className="font-mono text-xs text-tertiary">
                {PORTFOLIO_DATA.email}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <h4 className="text-xs font-semibold text-on-surface">Education</h4>
              <p className="text-[13px] font-medium text-on-surface">
                B.Tech in Computer Science &amp; Engineering
              </p>
              <p className="text-[13px] text-on-surface-variant">
                Bansal Institute of Engineering &amp; Technology (BIET), Lucknow — 3rd Year
              </p>
            </div>
            <div className="flex flex-col gap-1.5">
              <h4 className="text-xs font-semibold text-on-surface">Achievements</h4>
              <p className="text-[13px] font-medium text-on-surface">
                CHAKRAVYUH 1.0 Hackathon — 2nd Position
              </p>
              <p className="text-[13px] text-on-surface-variant">
                Designed and built a working technical prototype under competitive time
                constraints.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <h4 className="text-xs font-semibold text-on-surface">Technical Skills</h4>
            <p className="text-[13px] leading-relaxed text-on-surface-variant">{uniqueSkills}</p>
          </div>

          <div className="flex flex-col gap-1.5">
            <h4 className="text-xs font-semibold text-on-surface">Projects &amp; Certifications</h4>
            <p className="text-[13px] leading-relaxed text-on-surface-variant">
              {PORTFOLIO_DATA.projects.map((p) => `${p.title} (${p.status})`).join(' · ')} ·{' '}
              {PORTFOLIO_DATA.certifications.map((c) => c.title).join(' · ')}
            </p>
          </div>

          {PORTFOLIO_DATA.resumePdfUrl ? (
            <div className="rounded-lg overflow-hidden border border-outline-variant">
              <iframe
                src={PORTFOLIO_DATA.resumePdfUrl}
                title={`${PORTFOLIO_DATA.name} Resume PDF`}
                className="w-full h-96 bg-surface-lowest"
              />
            </div>
          ) : null}

          {actionNote ? (
            <div className="p-3 rounded-md border border-outline-variant bg-surface-container text-[13px] text-on-surface-variant">
              {actionNote}
            </div>
          ) : null}
        </div>
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-3 p-6 border-t border-outline-variant">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download PDF</span>
          </button>
          <button
            type="button"
            onClick={handleTogglePrintView}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-surface-high border border-outline-variant text-on-surface text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{printReady ? 'Standard View' : 'Print-Ready View'}</span>
          </button>
        </div>
        <button
          type="button"
          onClick={handleClose}
          className="px-4 py-2 rounded-md bg-surface-high text-on-surface text-sm font-semibold hover:bg-surface-highest transition-colors cursor-pointer"
        >
          Close
        </button>
      </footer>
    </ModalShell>
  );
}
