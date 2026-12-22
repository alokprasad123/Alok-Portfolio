import { type FormEvent, useState } from 'react';
import { Briefcase, Code2, Mail, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface StatusState {
  kind: 'success' | 'error';
  text: string;
}

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<StatusState | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: FormErrors = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please include at least 10 characters in your message.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setStatus(null);

    const cfg = PORTFOLIO_DATA.emailConfig;
    if (cfg.serviceId && cfg.templateId && cfg.publicKey) {
      try {
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: cfg.serviceId,
            template_id: cfg.templateId,
            user_id: cfg.publicKey,
            template_params: {
              from_name: name.trim(),
              from_email: email.trim(),
              subject: subject.trim(),
              message: message.trim(),
            },
          }),
        });
        // if (!response.ok) {
        //   throw new Error(`Email service returned status ${response.status}`);
        // }

        if (!response.ok) {
  const errorText = await response.text();
  throw new Error(errorText);
}
        setStatus({
          kind: 'success',
          text: 'Message sent successfully. Alok will respond shortly.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      // } catch {
      //   setStatus({
      //     kind: 'error',
      //     text: 'Unable to send right now. Please try again or reach out directly via LinkedIn or GitHub.',
      //   });

} catch (error) {
  console.error('EmailJS Error:', error);

  setStatus({
    kind: 'error',
    text: error instanceof Error
      ? error.message
      : 'Unable to send message. Please try again.',
  });



      } finally {
        setSubmitting(false);
      }
      return;
    }

    window.setTimeout(() => {
      setSubmitting(false);
      setStatus({
        kind: 'success',
        text: 'Message validated. Configure your EmailJS credentials in src/data/portfolioData.ts to enable live email delivery.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }, 450);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-surface-lowest">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-medium text-tertiary">07. Contact</span>
            <h2 className="font-headline text-[28px] leading-[34px] md:text-[40px] md:leading-[48px] tracking-[-0.02em] font-bold text-on-surface text-balance">
              Let&apos;s build something impactful together.
            </h2>
            <p className="text-[15px] leading-relaxed text-on-surface-variant max-w-prose">
              Open to software engineering internships, AI/ML collaborations, and full-stack
              development opportunities. Send a message directly using the form.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${PORTFOLIO_DATA.email}`}
              className="flex items-center gap-4 p-4 rounded-lg bg-surface-low border border-outline-variant hover:border-primary transition-colors duration-150"
            >
              <Mail className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-on-surface">Direct Email</p>
                <p className="font-mono text-xs text-on-surface-variant truncate">
                  {PORTFOLIO_DATA.email}
                </p>
              </div>
            </a>
            <a
              href={PORTFOLIO_DATA.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg bg-surface-low border border-outline-variant hover:border-primary transition-colors duration-150"
            >
              <Code2 className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-on-surface">GitHub</p>
                <p className="font-mono text-xs text-on-surface-variant">
                  Repositories &amp; source code
                </p>
              </div>
            </a>
            <a
              href={PORTFOLIO_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg bg-surface-low border border-outline-variant hover:border-primary transition-colors duration-150"
            >
              <Briefcase className="w-5 h-5 text-tertiary shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-on-surface">LinkedIn</p>
                <p className="font-mono text-xs text-on-surface-variant">
                  Connect professionally
                </p>
              </div>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 md:p-8 rounded-xl bg-surface-container border border-outline-variant flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 w-full">
                <span className="text-xs font-semibold text-on-surface">Full Name</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Recruiter or hiring manager"
                  className="w-full px-4 py-2.5 rounded-md bg-surface-lowest text-on-surface placeholder:text-outline border border-outline-variant text-[15px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                {errors.name ? (
                  <span role="alert" className="text-[13px] text-error">
                    {errors.name}
                  </span>
                ) : null}
              </label>

              <label className="flex flex-col gap-1.5 w-full">
                <span className="text-xs font-semibold text-on-surface">Email</span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 absolute left-3 text-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    name="email"
                    inputMode="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@company.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-md bg-surface-lowest text-on-surface placeholder:text-outline border border-outline-variant text-[15px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                {errors.email ? (
                  <span role="alert" className="text-[13px] text-error">
                    {errors.email}
                  </span>
                ) : null}
              </label>
            </div>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-xs font-semibold text-on-surface">Subject</span>
              <input
                type="text"
                name="subject"
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                aria-invalid={Boolean(errors.subject)}
                placeholder="Internship opportunity / Software Engineering role"
                className="w-full px-4 py-2.5 rounded-md bg-surface-lowest text-on-surface placeholder:text-outline border border-outline-variant text-[15px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              {errors.subject ? (
                <span role="alert" className="text-[13px] text-error">
                  {errors.subject}
                </span>
              ) : null}
            </label>

            <label className="flex flex-col gap-1.5 w-full">
              <span className="text-xs font-semibold text-on-surface">Message</span>
              <textarea
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                placeholder="Share role details, project scope, or interview availability..."
                className="w-full px-4 py-2.5 rounded-md bg-surface-lowest text-on-surface placeholder:text-outline border border-outline-variant text-[15px] focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-y"
              />
              {errors.message ? (
                <span role="alert" className="text-[13px] text-error">
                  {errors.message}
                </span>
              ) : null}
            </label>

            {status ? (
              <div
                role="status"
                className={`p-3.5 rounded-md border text-[13px] ${
                  status.kind === 'success'
                    ? 'border-success bg-surface-high text-on-surface'
                    : 'border-error bg-error-container text-on-error-container'
                }`}
              >
                {status.text}
              </div>
            ) : null}

            <div className="flex items-center justify-end pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-on-primary dark:bg-primary-container dark:text-on-primary-container text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
