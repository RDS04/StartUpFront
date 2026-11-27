import React from 'react';
import { useThemedTemplateData } from '../context';

const InstagramIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const CoupleSection: React.FC = () => {
  const { data } = useThemedTemplateData();

  return (
    <section className="p-[30px_24px] text-center bg-[var(--ibg2)]">
      <p className="font-script-themed text-[2.1rem] text-[var(--iprimary)] m-0">Mempelai</p>
      <p className="text-[var(--isoft)] max-w-[42ch] mx-auto mt-2 mb-6 text-[0.9rem] leading-[1.65]">
        Dengan memohon rahmat dan ridha Tuhan Yang Maha Esa, kami bermaksud menyempurnakan separuh agama dalam ikatan pernikahan.
      </p>
      <div className="grid grid-cols-1 min-[440px]:grid-cols-[1fr_auto_1fr] gap-3 items-start max-w-[560px] mx-auto justify-items-center min-[440px]:justify-items-stretch">
        <div className="text-center max-w-[230px]">
          <div className="avatar-ring w-28 h-28 mx-auto mb-3 rounded-full p-[5px] border-2 border-dashed border-[var(--iaccent)] relative">
            {data.groom.avatar ? (
              <img
                src={data.groom.avatar}
                alt={data.groom.fullName}
                className="w-full h-full rounded-full object-cover border border-[var(--iline)]"
              />
            ) : (
              <span className="mono absolute inset-[5px] rounded-full bg-[var(--isurface)] border border-[var(--iline)] flex items-center justify-center font-script-themed text-[2.4rem] text-[var(--ideep)]">
                {data.groom.mono}
              </span>
            )}
          </div>
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
            Mempelai Pria
          </p>
          <h3 className="font-serif-themed mt-1 mb-1 text-[1.2rem] font-bold">{data.groom.fullName}</h3>
          <p className="m-0 text-[0.82rem] text-[var(--isoft)] leading-[1.55]">{data.groom.parents}</p>
          {data.groom.instagram && (
            <a
              href={`https://instagram.com/${data.groom.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--iline)] bg-[var(--isurface)] px-3 py-1 text-[0.75rem] font-semibold text-[var(--iprimary)] no-underline hover:opacity-80"
            >
              <InstagramIcon />@{data.groom.instagram}
            </a>
          )}
        </div>

        <div className="font-script-themed text-[2.8rem] text-[var(--iaccent)] self-center my-0.5" aria-hidden="true">
          &amp;
        </div>

        <div className="text-center max-w-[230px]">
          <div className="avatar-ring w-28 h-28 mx-auto mb-3 rounded-full p-[5px] border-2 border-dashed border-[var(--iaccent)] relative">
            {data.bride.avatar ? (
              <img
                src={data.bride.avatar}
                alt={data.bride.fullName}
                className="w-full h-full rounded-full object-cover border border-[var(--iline)]"
              />
            ) : (
              <span className="mono absolute inset-[5px] rounded-full bg-[var(--isurface)] border border-[var(--iline)] flex items-center justify-center font-script-themed text-[2.4rem] text-[var(--ideep)]">
                {data.bride.mono}
              </span>
            )}
          </div>
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
            Mempelai Wanita
          </p>
          <h3 className="font-serif-themed mt-1 mb-1 text-[1.2rem] font-bold">{data.bride.fullName}</h3>
          <p className="m-0 text-[0.82rem] text-[var(--isoft)] leading-[1.55]">{data.bride.parents}</p>
          {data.bride.instagram && (
            <a
              href={`https://instagram.com/${data.bride.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--iline)] bg-[var(--isurface)] px-3 py-1 text-[0.75rem] font-semibold text-[var(--iprimary)] no-underline hover:opacity-80"
            >
              <InstagramIcon />@{data.bride.instagram}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
