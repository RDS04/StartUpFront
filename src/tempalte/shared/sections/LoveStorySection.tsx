import React from 'react';
import { Heart } from 'lucide-react';
import { useThemedTemplateData } from '../context';
import { SectionFloral } from '../components/FloralDecor';

export const LoveStorySection: React.FC = () => {
  const { data } = useThemedTemplateData();
  if (!data.stories || data.stories.length === 0) return null;

  return (
    <section className="relative overflow-hidden py-10 px-5 sm:px-6 bg-[var(--ibg2)]">
      <SectionFloral variant="default" />

      <div className="relative z-[1] max-w-[480px] mx-auto">
        <div className="text-center">
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)] m-0">
            Kisah Kami
          </p>
          <h2 className="font-serif-themed text-[1.8rem] mt-1.5 mb-0 font-bold text-[var(--iink)]">
            Love Story
          </h2>
          <div className="rule" />
        </div>

        <div className="relative mt-6 pl-8 space-y-5">
          {/* Vertical gradient line */}
          <span
            className="absolute left-[13px] top-3 bottom-4 w-[2px] rounded-full"
            style={{ background: 'linear-gradient(180deg, var(--iaccent), var(--iprimary), transparent)' }}
            aria-hidden="true"
          />

          {data.stories.map((s, idx) => (
            <div key={`${s.year}-${idx}`} className="relative">
              {/* Heart Milestone Node */}
              <span
                className="absolute -left-8 top-4 w-7 h-7 rounded-full border-2 border-[var(--isurface)] bg-[var(--iaccent)] text-white shadow-md flex items-center justify-center"
                aria-hidden="true"
              >
                <Heart className="w-3.5 h-3.5 fill-current" />
              </span>

              <div className="rounded-2xl border border-[var(--iline)] bg-[var(--isurface)] p-4 sm:p-5 text-left shadow-[0_10px_26px_rgba(0,0,0,0.06)] transition-transform duration-300 hover:-translate-y-0.5">
                <span className="inline-block rounded-full bg-[var(--ibg2)] border border-[var(--iline)] px-2.5 py-0.5 text-[0.68rem] font-extrabold tracking-[0.14em] uppercase text-[var(--iprimary)]">
                  {s.chapter ? `${s.chapter} · ${s.year}` : s.year}
                </span>
                <h3 className="font-serif-themed text-[1.08rem] font-bold text-[var(--iink)] mt-2 mb-1">
                  {s.title}
                </h3>
                {s.image && (
                  <img
                    src={s.image}
                    alt={s.title}
                    className="my-2.5 w-full max-h-44 rounded-xl object-cover border border-[var(--iline)]"
                  />
                )}
                <p className="m-0 text-[0.85rem] text-[var(--isoft)] leading-[1.65]">{s.story}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
