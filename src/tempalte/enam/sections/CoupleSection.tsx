import React from 'react';
import { useTemplateEnamData } from '../context';

export const CoupleSection: React.FC = () => {
  const { data } = useTemplateEnamData();

  return (
    <section className="p-[30px_24px] text-center bg-[var(--ibg2)]">
      <p className="font-script-enam text-[2.1rem] text-[var(--iprimary)] m-0">Mempelai</p>
      <p className="text-[var(--isoft)] max-w-[42ch] mx-auto mt-2 mb-6 text-[0.9rem] leading-[1.65]">
        Dengan memohon rahmat dan ridha Tuhan Yang Maha Esa, kami bermaksud menyempurnakan separuh agama dalam ikatan pernikahan.
      </p>
      <div className="grid grid-cols-1 min-[440px]:grid-cols-[1fr_auto_1fr] gap-3 items-start max-w-[560px] mx-auto justify-items-center min-[440px]:justify-items-stretch">
        <div className="text-center max-w-[230px]">
          <div className="avatar-ring w-28 h-28 mx-auto mb-3 rounded-full p-[5px] border-2 border-dashed border-[var(--iaccent)] relative">
            <span className="mono absolute inset-[5px] rounded-full bg-[var(--isurface)] border border-[var(--iline)] flex items-center justify-center font-script-enam text-[2.4rem] text-[var(--ideep)]">
              {data.groom.mono}
            </span>
          </div>
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
            Mempelai Pria
          </p>
          <h3 className="font-serif-enam mt-1 mb-1 text-[1.2rem] font-bold">{data.groom.fullName}</h3>
          <p className="m-0 text-[0.82rem] text-[var(--isoft)] leading-[1.55]">{data.groom.parents}</p>
        </div>

        <div className="font-script-enam text-[2.8rem] text-[var(--iaccent)] self-center my-0.5" aria-hidden="true">
          &amp;
        </div>

        <div className="text-center max-w-[230px]">
          <div className="avatar-ring w-28 h-28 mx-auto mb-3 rounded-full p-[5px] border-2 border-dashed border-[var(--iaccent)] relative">
            <span className="mono absolute inset-[5px] rounded-full bg-[var(--isurface)] border border-[var(--iline)] flex items-center justify-center font-script-enam text-[2.4rem] text-[var(--ideep)]">
              {data.bride.mono}
            </span>
          </div>
          <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
            Mempelai Wanita
          </p>
          <h3 className="font-serif-enam mt-1 mb-1 text-[1.2rem] font-bold">{data.bride.fullName}</h3>
          <p className="m-0 text-[0.82rem] text-[var(--isoft)] leading-[1.55]">{data.bride.parents}</p>
        </div>
      </div>
    </section>
  );
};
