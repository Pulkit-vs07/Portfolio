import { useState } from 'react';
import { ArrowUpRight, Check, Download, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { Reveal } from '../animations/Reveal';
import { SectionIndex } from '../ui/SectionIndex';

export function ContactSection() {
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'done' | 'error'>('idle');

  const handleResumeDownload = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');

    try {
      const response = await fetch(PROFILE.contact.resumePath);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = 'Pulkit_Dadhich_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

      setDownloadState('done');
      setTimeout(() => setDownloadState('idle'), 2500);
    } catch {
      setDownloadState('error');
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="bg-[var(--bg-primary)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionIndex number="05" label="GET IN TOUCH" />
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal delay={0.05} className="lg:col-span-7">
            <h2 className="font-display text-[36px] font-semibold leading-[1.04] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[52px]">
              {PROFILE.contact.heading}
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-[var(--text-secondary)]">
              {PROFILE.contact.description}
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-2 rounded-[6px] bg-[var(--text-primary)] px-5 py-3 text-[13px] font-medium text-[var(--bg-primary)] transition-all duration-200 hover:-translate-y-px hover:bg-[var(--accent-blue)] active:translate-y-0"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send an Email</span>
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-[13px] font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-px hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-3 text-[13px] font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-px hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleResumeDownload}
                disabled={downloadState === 'downloading'}
                className="inline-flex items-center gap-2 rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-4 py-3 text-[13px] font-medium text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-px hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] active:translate-y-0 disabled:opacity-60"
              >
                {downloadState === 'done' ? (
                  <Check className="h-4 w-4 text-[var(--accent-status)]" aria-hidden="true" />
                ) : (
                  <Download className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {downloadState === 'downloading'
                    ? 'Preparing PDF...'
                    : downloadState === 'done'
                    ? 'Resume Downloaded'
                    : 'Download Resume'}
                </span>
              </button>
            </div>

            {downloadState === 'error' && (
              <p role="alert" className="mt-3 text-[13px] text-red-700">
                Could not download resume automatically. Please email{' '}
                <a
                  href={`mailto:${PROFILE.contact.email}?subject=Resume%20Request`}
                  className="underline"
                >
                  {PROFILE.contact.email}
                </a>
                .
              </p>
            )}
          </Reveal>

          {/* Right Direct Details Panel */}
          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="divide-y divide-[var(--border-hairline)] rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]">
              <div className="p-5">
                <p className="font-mono-label text-[10px] font-medium text-[var(--text-muted)]">
                  EMAIL
                </p>
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="mt-1.5 inline-block break-all font-display text-[18px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
                >
                  {PROFILE.contact.email}
                </a>
              </div>

              <div className="p-5">
                <p className="font-mono-label text-[10px] font-medium text-[var(--text-muted)]">
                  PHONE
                </p>
                <a
                  href={`tel:${PROFILE.contact.phone}`}
                  className="mt-1.5 inline-flex items-center gap-2 font-display text-[17px] font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
                >
                  <Phone className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
                  <span>{PROFILE.contact.phone}</span>
                </a>
              </div>

              <div className="p-5">
                <p className="font-mono-label text-[10px] font-medium text-[var(--text-muted)]">
                  LOCATION
                </p>
                <p className="mt-1.5 font-display text-[16px] font-medium text-[var(--text-primary)]">
                  {PROFILE.locationFull}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
