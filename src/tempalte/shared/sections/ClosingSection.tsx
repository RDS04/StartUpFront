import React from 'react';
import { useThemedTemplateData } from '../context';
import { SectionFloral } from '../components/FloralDecor';

export const ClosingSection: React.FC = () => {
  const { data } = useThemedTemplateData();
  const coupleNames = `${data.groom.nickName} & ${data.bride.nickName}`;

  return (
    <section className="relative overflow-hidden p-[38px_24px] text-center bg-[var(--ibg2)]">
      <SectionFloral variant="alt" />
      <div className="relative z-[1]">
        <p className="font-script-themed text-[2.2rem] text-[var(--iprimary)] m-0">Terima Kasih</p>
        <p className="text-[var(--isoft)] max-w-[46ch] mx-auto mt-2.5 mb-0 text-[0.9rem] leading-[1.7]">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami beserta keluarga apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
        </p>
        <p className="mt-[18px] mb-0.5 text-[0.82rem]">Kami yang berbahagia,</p>
        <p className="font-script-themed text-[2.3rem] text-[var(--ideep)] m-0">{coupleNames}</p>
      </div>
    </section>
  );
};
