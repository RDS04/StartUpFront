import React from 'react';
import { useTemplateLimaData } from '../context';

export const CoupleSection: React.FC = () => {
  const { data } = useTemplateLimaData();

  return (
    <section className="p-[30px_24px] text-center bg-[var(--ibg2)]">
      <p className="font-script-lima text-[2.1rem] text-[var(--iprimary)] m-0">Mempelai</p>
      <p className="text-[var(--isoft)] max-w-[42ch] mx-auto mt-2 mb-6 text-[0.9rem] leading-[1.65]">
        Dengan memohon rahmat dan ridha Tuhan Yang Maha Esa, kami bermaksud menyempurnakan separuh agama dalam ikatan pernikahan.
      </p>
      <div className="flex flex-col items-center gap-5 max-w-[360px] mx-auto">
        <div className="text-center w-full max-w-[280px]">
          <div className="avatar-ring w-28 h-28 mx-auto mb-3 rounded-full p-[5px] border-2 border-dashed border-[var(--iaccent)] relative">
            {data.groom.avatar ? (
              <img src={data.groom.avatar} alt={data.groom.fullName} className="w-full h-full rounded-full object-cover object-top" />
            ) : (
              <span className="mono absolute inset-[5px] rounded-full bg-[var(--isurface)] border border-[var(--iline)] flex items-center justify-center font-script-lima text-[2.4rem] text-[var(--ideep)]">
                {data.groom.mono}
              </span>
            )}
          </div>
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
            Mempelai Pria
          </p>
          <h3 className="font-serif-lima mt-1 mb-1 text-[1.2rem] font-bold">{data.groom.fullName}</h3>
          <p className="m-0 text-[0.82rem] text-[var(--isoft)] leading-[1.55]">{data.groom.parents}</p>
          {data.groom.instagram && (
            <a
              href={`https://instagram.com/${data.groom.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block rounded-full border border-[var(--iline)] bg-[var(--isurface)] px-3 py-1 text-[0.74rem] font-semibold text-[var(--iprimary)] no-underline"
            >
              @{data.groom.instagram}
            </a>
          )}
        </div>

        <div className="font-script-lima text-[2.8rem] text-[var(--iaccent)] self-center my-0.5" aria-hidden="true">
          &amp;
        </div>

        <div className="text-center w-full max-w-[280px]">
          <div className="avatar-ring w-28 h-28 mx-auto mb-3 rounded-full p-[5px] border-2 border-dashed border-[var(--iaccent)] relative">
            {data.bride.avatar ? (
              <img src={data.bride.avatar} alt={data.bride.fullName} className="w-full h-full rounded-full object-cover object-top" />
            ) : (
              <span className="mono absolute inset-[5px] rounded-full bg-[var(--isurface)] border border-[var(--iline)] flex items-center justify-center font-script-lima text-[2.4rem] text-[var(--ideep)]">
                {data.bride.mono}
              </span>
            )}
          </div>
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
            Mempelai Wanita
          </p>
          <h3 className="font-serif-lima mt-1 mb-1 text-[1.2rem] font-bold">{data.bride.fullName}</h3>
          <p className="m-0 text-[0.82rem] text-[var(--isoft)] leading-[1.55]">{data.bride.parents}</p>
          {data.bride.instagram && (
            <a
              href={`https://instagram.com/${data.bride.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block rounded-full border border-[var(--iline)] bg-[var(--isurface)] px-3 py-1 text-[0.74rem] font-semibold text-[var(--iprimary)] no-underline"
            >
              @{data.bride.instagram}
            </a>
          )}
        </div>
      </div>
    </section>
  );
};
