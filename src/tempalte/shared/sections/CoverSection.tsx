import React, { useMemo } from 'react';
import { useThemedTemplateData } from '../context';

interface CoverSectionProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  guestName: string;
  opened: boolean;
  isEmbedded?: boolean;
  onOpen: () => void;
}

export const CoverSection: React.FC<CoverSectionProps> = ({
  sectionRef,
  guestName,
  opened,
  isEmbedded = false,
  onOpen,
}) => {
  const { data } = useThemedTemplateData();
  const coupleNames = `${data.groom.nickName} & ${data.bride.nickName}`;
  const sealText = `${data.groom.mono}&${data.bride.mono}`;

  const particles = useMemo(() => {
    const petals = Array.from({ length: 16 }, (_, i) => {
      const size = 7 + ((i * 3) % 9);
      return {
        id: `p-${i}`,
        width: size,
        height: size * 0.72,
        left: (i * 6.1 + 2) % 96,
        bg: data.petalColors[i % data.petalColors.length],
        dur: 7 + (i % 8),
        delay: -((i * 1.3) % 10),
      };
    });
    const motes = Array.from({ length: 14 }, (_, i) => {
      const size = 2 + (i % 3);
      return {
        id: `m-${i}`,
        size,
        left: (i * 7.3 + 4) % 97,
        top: (i * 11.7 + 5) % 80,
        dur: 1.8 + (i % 3) * 0.7,
        delay: -((i * 0.6) % 3),
      };
    });
    return { petals, motes };
  }, [data.petalColors]);

  return (
    <section ref={sectionRef} className={`cover relative ${isEmbedded ? 'min-h-[600px]' : 'min-h-[100dvh]'} flex flex-col justify-between`} aria-label="Sampul undangan">
      <div className="hero-img">
        <img
          src={data.coverImg}
          alt={`Ilustrasi pasangan ${coupleNames}`}
          className="w-full h-full object-cover object-[center_16%]"
        />
      </div>
      <div className="veil" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[2]" aria-hidden="true">
        {particles.petals.map((p) => (
          <span
            key={p.id}
            className="petal"
            style={{
              width: `${p.width}px`,
              height: `${p.height}px`,
              left: `${p.left}%`,
              background: p.bg,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
        {particles.motes.map((m) => (
          <span
            key={m.id}
            className="mote"
            style={{
              width: `${m.size}px`,
              height: `${m.size}px`,
              left: `${m.left}%`,
              top: `${m.top}%`,
              animationDuration: `${m.dur}s`,
              animationDelay: `${m.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-[6] mt-auto text-center px-[22px] pt-[26px] pb-2.5">
        <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
          The Wedding Of
        </p>
        <div
          className="font-script-themed text-[3.1rem] leading-[1.08] text-[var(--ideep)]"
          style={data.coverFont ? { fontFamily: data.coverFont } : undefined}
        >
          {coupleNames}
        </div>
        <p className="font-bold tracking-[0.12em] text-[0.85rem] mt-2">{data.event.dateLine}</p>
        <div className="mx-auto mt-[18px] max-w-[300px] bg-[var(--isurface)]/90 border border-[var(--iline)] rounded-2xl px-4 py-[13px] backdrop-blur-xs">
          <small className="block text-[var(--isoft)] text-[0.74rem]">Kepada Yth. Bapak/Ibu/Saudara/i</small>
          <strong className="block mt-[3px] text-base">{guestName}</strong>
          <small className="block text-[var(--isoft)] text-[0.74rem] mt-0.5">di tempat</small>
        </div>
      </div>

      <div className="door left" aria-hidden="true" />
      <div className="door right" aria-hidden="true" />
      <div className="seal-wrap" aria-hidden="true">
        <span className="w-[74px] h-[74px] mt-[158px] rounded-full bg-[var(--iaccent)] text-[#fff8ea] flex items-center justify-center font-serif-themed text-[1.25rem] font-bold shadow-[0_10px_26px_rgba(0,0,0,0.28)] translate-x-[37px] flex-none">
          {sealText}
        </span>
      </div>

      <div className="relative z-[6] text-center pb-3">
        {!opened && (
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-[9px] font-bold rounded-full px-6 py-3 min-h-[48px] transition active:scale-[0.97] bg-[var(--ideep)] text-[#fdfbf3] border-0 cursor-pointer shadow-md"
          >
            💌 &nbsp;Buka Undangan
          </button>
        )}
        <div className="scroll-cue mx-auto mt-3.5 w-6 h-10 border-2 border-[var(--isoft)] rounded-[14px] relative opacity-75" aria-hidden="true" />
      </div>
    </section>
  );
};
