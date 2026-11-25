import React from 'react';
import { useTemplateLimaData } from '../context';

export const LoveStorySection: React.FC = () => {
  const { data } = useTemplateLimaData();

  return (
    <section className="p-[30px_24px] bg-[var(--ibg2)]">
      <div className="text-center">
        <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">Kisah Kami</p>
        <h2 className="font-serif-lima text-[1.7rem] mt-2 mb-0 font-bold">Love Story</h2>
        <div className="rule" />
      </div>
      <div className="timeline max-w-[480px] mx-auto relative text-left pl-[26px] mt-[22px]">
        {data.stories.map((s, idx) => (
          <div key={`${s.year}-${idx}`} className="tl-item relative pb-5">
            <small className="block text-[var(--iaccent)] font-extrabold text-[0.7rem] tracking-[0.14em] uppercase mb-0.5">
              {s.year}
            </small>
            <b className="font-serif-lima text-[1.02rem]">{s.title}</b>
            <p className="mt-1 mb-0 text-[0.86rem] text-[var(--isoft)] leading-[1.6]">{s.story}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
