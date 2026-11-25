import React, { useState } from 'react';
import { useTemplateEnamData } from '../context';

interface GiftSectionProps {
  onShowToast: (msg: string) => void;
}

export const GiftSection: React.FC<GiftSectionProps> = ({ onShowToast }) => {
  const { data } = useTemplateEnamData();
  const [envFlipped, setEnvFlipped] = useState(false);
  const sealText = `${data.groom.mono}&${data.bride.mono}`;

  const handleCopyAccount = (bank: string, num: string) => {
    const clean = num.replace(/\s/g, '');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(clean).then(
        () => onShowToast(`Nomor ${bank} tersalin: ${num}`),
        () => onShowToast(`Catat manual ya: ${num}`)
      );
    } else {
      onShowToast(`Nomor ${bank}: ${num}`);
    }
  };

  return (
    <section className="p-[30px_24px] text-center">
      <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">Tanda Kasih</p>
      <h2 className="font-serif-enam text-[1.7rem] mt-2 mb-0 font-bold">Amplop Digital</h2>
      <div className="rule" />
      <p className="text-[var(--isoft)] max-w-[44ch] mx-auto mb-[18px] text-[0.9rem] leading-[1.65]">
        Doa restu adalah hadiah terindah. Jika berkenan memberi tanda kasih, <strong>klik amplopnya</strong> — ia akan berputar 3D dan membuka nomor rekening di baliknya.
      </p>
      <div className="env3d-scene max-w-[380px] mx-auto mt-1.5">
        <div
          onClick={() => setEnvFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setEnvFlipped((f) => !f);
            }
          }}
          role="button"
          tabIndex={0}
          aria-label="Amplop digital, klik untuk membalik dan melihat nomor rekening"
          className={`env3d relative w-full aspect-[8/5] cursor-pointer ${envFlipped ? 'flipped' : ''}`}
        >
          <div className="env-face env-front absolute inset-0 rounded-[18px] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.22)] bg-[linear-gradient(150deg,var(--iprimary),var(--ideep))] text-[#fff8ea] flex flex-col items-center justify-center gap-1">
            <span className="w-14 h-14 rounded-full bg-[var(--iaccent)] flex items-center justify-center font-script-enam text-[1.5rem] text-white relative z-[2] shadow-[0_8px_18px_rgba(0,0,0,0.3)]">
              {sealText}
            </span>
            <p className="relative z-[2] mt-0.5 mb-0 font-bold tracking-[0.08em] text-[0.8rem]">
              AMPLOP DIGITAL
            </p>
            <small className="relative z-[2] opacity-[0.85] text-[0.72rem]">Klik untuk membalik ✦</small>
          </div>

          <div className="env-face env-back absolute inset-0 rounded-[18px] overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.22)] bg-[var(--isurface)] border-[1.5px] border-[var(--iline)] p-4 flex flex-col gap-[9px] justify-center">
            {data.banks.map((b, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2.5 bg-[var(--ibg2)] border border-[var(--iline)] rounded-xl py-2 px-3"
              >
                <div className="text-left min-w-0">
                  <small className="block text-[var(--isoft)] text-[0.66rem] tracking-[0.08em] uppercase font-extrabold truncate">
                    {b.bank} · {b.name}
                  </small>
                  <b className="text-[0.95rem] tracking-[0.03em]">{b.num}</b>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCopyAccount(b.bank, b.num);
                  }}
                  className="border-0 cursor-pointer text-[0.74rem] font-extrabold bg-[var(--ideep)] text-[#fdfbf3] px-3.5 py-2 rounded-full min-h-[34px] shrink-0"
                >
                  Salin
                </button>
              </div>
            ))}
            <p className="m-0 text-center text-[0.72rem] text-[var(--isoft)]">
              Klik amplop lagi untuk membalik kembali
            </p>
          </div>
        </div>
      </div>
      <p className="text-[var(--isoft)] text-[0.78rem] mt-3.5">
        Tombol <strong>Salin</strong> menyalin nomor ke clipboard kamu.
      </p>
    </section>
  );
};
