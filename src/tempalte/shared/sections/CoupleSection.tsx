import React from 'react';
import { Sparkles } from 'lucide-react';
import { useThemedTemplateData } from '../context';
import { SectionFloral } from '../components/FloralDecor';

const InstagramIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const CoupleSection: React.FC = () => {
  const { data } = useThemedTemplateData();

  const renderPersonCard = (
    role: string,
    person: typeof data.groom,
    floralVariant: 'default' | 'alt'
  ) => (
    <div className="relative w-full overflow-hidden rounded-[26px] border border-[var(--iline)] bg-[var(--isurface)] px-5 py-7 shadow-[0_14px_34px_rgba(0,0,0,0.08)] transition-transform duration-300 hover:-translate-y-0.5">
      <SectionFloral variant={floralVariant} />
      <div className="relative z-[1] flex flex-col items-center text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--iline)] bg-[var(--ibg2)] px-3.5 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.24em] text-[var(--iprimary)] mb-4">
          <Sparkles className="w-3 h-3 text-[var(--iaccent)]" />
          {role}
        </span>

        <div className="relative w-44 h-44 sm:w-48 sm:h-48 mx-auto mb-5 group">
          {/* Soft Pulsing Aura */}
          <div
            className="absolute -inset-2 rounded-full opacity-35 blur-md animate-pulse pointer-events-none"
            style={{ background: 'radial-gradient(circle, var(--iaccent), transparent 70%)' }}
          />
          {/* Outer Ornate Rotating Ring */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-[var(--iaccent)] animate-[spin_28s_linear_infinite] pointer-events-none" />
          {/* Inner Counter-Rotating Dotted Ring */}
          <div className="absolute inset-1.5 rounded-full border border-dotted border-[var(--iprimary)]/60 animate-[spin_20s_linear_infinite_reverse] pointer-events-none" />
          {/* Stationary Portrait */}
          <div className="relative z-[1] w-full h-full rounded-full p-2.5">
            <div className="w-full h-full rounded-full border-2 border-[var(--iline)] bg-[var(--ibg2)] shadow-[0_12px_28px_rgba(0,0,0,0.12)] overflow-hidden transition-transform duration-500 group-hover:scale-[1.03]">
              {person.avatar ? (
                <img
                  src={person.avatar}
                  alt={person.fullName}
                  className="w-full h-full rounded-full object-cover object-top"
                />
              ) : (
                <span className="w-full h-full rounded-full bg-[var(--isurface)] flex items-center justify-center font-script-themed text-[3.2rem] text-[var(--ideep)]">
                  {person.mono}
                </span>
              )}
            </div>
          </div>
          {/* Floating Sparkle Accent */}
          <span className="floral-petal-float absolute top-2 right-2 z-[2] w-7 h-7 rounded-full bg-[var(--isurface)] border border-[var(--iline)] shadow-md flex items-center justify-center text-[var(--iaccent)]">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
        </div>

        <h3 className="font-serif-themed text-[1.32rem] font-bold text-[var(--iink)] m-0 leading-snug">
          {person.fullName}
        </h3>
        <p className="mt-1.5 mb-0 text-[0.83rem] text-[var(--isoft)] leading-[1.6] max-w-[30ch]">
          {person.parents}
        </p>

        {person.instagram && (
          <a
            href={`https://instagram.com/${person.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--iline)] bg-[var(--ibg2)] px-4 py-1.5 text-[0.76rem] font-bold text-[var(--iprimary)] no-underline hover:opacity-80 shadow-xs"
          >
            <InstagramIcon />@{person.instagram}
          </a>
        )}
      </div>
    </div>
  );

  return (
    <section className="relative overflow-hidden py-10 px-5 sm:px-6 text-center bg-[var(--ibg2)]">
      <SectionFloral variant="default" />

      <div className="relative z-[1] max-w-[460px] mx-auto">
        <p className="font-script-themed text-[2.3rem] text-[var(--iprimary)] m-0 leading-tight">
          Mempelai
        </p>
        <div className="rule" />
        <p className="text-[var(--isoft)] max-w-[40ch] mx-auto mt-2 mb-7 text-[0.88rem] leading-[1.65]">
          Dengan memohon rahmat dan ridha Tuhan Yang Maha Esa, kami bermaksud menyempurnakan separuh agama dalam ikatan pernikahan.
        </p>

        <div className="flex flex-col items-center gap-4">
          {renderPersonCard('Mempelai Pria', data.groom, 'default')}

          <div className="flex items-center justify-center gap-3 w-full py-1" aria-hidden="true">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[var(--iaccent)]/50" />
            <span className="w-12 h-12 rounded-full bg-[var(--isurface)] border border-[var(--iline)] shadow-md flex items-center justify-center font-script-themed text-[2rem] text-[var(--iaccent)]">
              &amp;
            </span>
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[var(--iaccent)]/50" />
          </div>

          {renderPersonCard('Mempelai Wanita', data.bride, 'alt')}
        </div>
      </div>
    </section>
  );
};
