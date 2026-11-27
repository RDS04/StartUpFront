import React from 'react';
import { useThemedTemplateData } from '../context';

export const EventSection: React.FC = () => {
  const { data } = useThemedTemplateData();

  return (
    <section className="p-[30px_24px] text-center">
      <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
        Rangkaian Acara
      </p>
      <h2 className="font-serif-themed text-[1.7rem] mt-2 mb-0 font-bold">Akad &amp; Resepsi</h2>
      <div className="rule" />
      <div className="grid grid-cols-1 min-[440px]:grid-cols-2 gap-3.5 max-w-[640px] mx-auto mt-5">
        <div className="bg-[var(--isurface)] border border-[var(--iline)] rounded-[20px] px-[18px] py-[22px] text-center shadow-[0_10px_24px_rgba(0,0,0,0.06)] relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-[var(--iaccent)]">
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">Akad Nikah</p>
          <div className="font-serif-themed text-[2.5rem] leading-none text-[var(--ideep)] mt-1">{data.event.akadDay}</div>
          <h3 className="font-serif-themed mt-2 mb-0.5 text-[1.1rem] font-bold">{data.event.akadDate}</h3>
          <p className="my-[3px] text-[0.83rem] text-[var(--isoft)] leading-[1.55]">{data.event.akadTime}</p>
          <p className="my-[3px] text-[0.83rem] text-[var(--isoft)] leading-[1.55]">
            {data.event.akadPlace}
            {data.event.akadAddress ? <><br />{data.event.akadAddress}</> : null}
          </p>
          {data.event.akadMapsUrl && (
            <a
              href={data.event.akadMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--iline)] bg-[var(--ibg2)] px-3.5 py-1.5 text-[0.74rem] font-bold text-[var(--iprimary)] no-underline hover:opacity-80"
            >
              🗺️ Peta Akad
            </a>
          )}
        </div>

        <div className="bg-[var(--isurface)] border border-[var(--iline)] rounded-[20px] px-[18px] py-[22px] text-center shadow-[0_10px_24px_rgba(0,0,0,0.06)] relative overflow-hidden before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-[var(--iaccent)]">
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">Resepsi</p>
          <div className="font-serif-themed text-[2.5rem] leading-none text-[var(--ideep)] mt-1">{data.event.resepsiDay}</div>
          <h3 className="font-serif-themed mt-2 mb-0.5 text-[1.1rem] font-bold">{data.event.resepsiDate}</h3>
          <p className="my-[3px] text-[0.83rem] text-[var(--isoft)] leading-[1.55]">{data.event.resepsiTime}</p>
          <p className="my-[3px] text-[0.83rem] text-[var(--isoft)] leading-[1.55]">
            {data.event.resepsiPlace}
            {data.event.resepsiAddress ? <><br />{data.event.resepsiAddress}</> : null}
          </p>
          {data.event.resepsiMapsUrl && (
            <a
              href={data.event.resepsiMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--iline)] bg-[var(--ibg2)] px-3.5 py-1.5 text-[0.74rem] font-bold text-[var(--iprimary)] no-underline hover:opacity-80"
            >
              🗺️ Peta Resepsi
            </a>
          )}
        </div>
      </div>

      <div className="mt-[18px]">
        <a
          href={data.event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[9px] font-bold rounded-full px-6 py-3 min-h-[48px] no-underline bg-[var(--ideep)] text-[#fdfbf3]"
        >
          🗺️ Buka Google Maps
        </a>
      </div>
    </section>
  );
};
