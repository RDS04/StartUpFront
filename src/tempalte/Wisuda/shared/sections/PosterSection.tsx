import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, GraduationCap } from 'lucide-react';
import { useWisudaThemedData } from '../context';
import { Particles } from '../components/Particles';

interface PosterSectionProps {
  guestName: string;
}

export const PosterSection: React.FC<PosterSectionProps> = ({ guestName }) => {
  const { data } = useWisudaThemedData();
  const [cd, setCd] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const target = new Date(data.dateISO).getTime();
    const tick = () => {
      const diff = Math.max(0, (isNaN(target) ? Date.now() : target) - Date.now());
      setCd({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [data.dateISO]);

  return (
    <article
      className="relative overflow-hidden rounded-[26px] border border-[var(--wline)] bg-[var(--wsurface)] shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
      style={{ background: data.posterBg || undefined }}
    >
      <Particles />

      {/* Header Poster + Foto */}
      <div className="relative z-[1]">
        <div
          className="relative w-full aspect-[4/4.3] overflow-hidden"
          style={{ background: data.coverBg }}
        >
          {data.coverImg && (
            <img
              src={data.coverImg}
              alt={data.imgAlt}
              className="w-full h-full object-cover object-top"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-white">
              <GraduationCap className="w-3.5 h-3.5 text-[var(--waccent2)]" />
              {data.label}
            </span>
          </div>
          <div className="absolute bottom-4 left-5 right-5 text-center text-white">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/80 mb-1">
              Kepada Yth. {guestName}
            </p>
            <h1
              className={`m-0 leading-tight drop-shadow-md ${
                data.boldName
                  ? 'text-[1.65rem] font-extrabold uppercase tracking-wide'
                  : 'wisuda-serif text-[1.75rem] font-bold'
              }`}
            >
              {data.fullName}
            </h1>
            <p className="mt-1 mb-0 text-[12px] font-semibold text-white/90">{data.deg}</p>
          </div>
        </div>

        {/* Body */}
        <div className="px-5 py-6 sm:px-7 text-center space-y-5">
          <p className="text-[13.5px] leading-[1.7] text-[var(--wmuted)] m-0">{data.greeting}</p>

          {/* Tanggal Utama */}
          <div className="rounded-2xl border border-[var(--wline)] bg-[var(--wbg)]/60 px-4 py-3.5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--waccent)] m-0">
              {data.dayLabel}
            </p>
            <p className="wisuda-serif text-[1.45rem] font-bold text-[var(--wink)] mt-0.5 mb-1">
              {data.dateBig}
            </p>
            <p className="text-[12px] text-[var(--wmuted)] m-0">{data.family}</p>
          </div>

          {/* Bio */}
          <p className="text-[13px] leading-[1.68] text-[var(--wmuted)] m-0">{data.bio}</p>

          {/* Countdown */}
          <div className="grid grid-cols-4 gap-2 max-w-[340px] mx-auto">
            {[
              { label: 'Hari', val: cd.d },
              { label: 'Jam', val: cd.h },
              { label: 'Menit', val: cd.m },
              { label: 'Detik', val: cd.s },
            ].map((c) => (
              <div
                key={c.label}
                className="rounded-xl border border-[var(--wline)] bg-[var(--wbg)]/70 py-2.5 px-1"
              >
                <div className="text-[1.25rem] font-extrabold text-[var(--waccent)] tabular-nums leading-none">
                  {String(c.val).padStart(2, '0')}
                </div>
                <div className="text-[10px] uppercase tracking-[0.12em] text-[var(--wmuted)] mt-1 font-bold">
                  {c.label}
                </div>
              </div>
            ))}
          </div>

          {/* Rangkaian Acara */}
          <div className="space-y-3 text-left pt-1">
            {data.events.map((ev, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-2xl border border-[var(--wline)] bg-[var(--wbg)]/65 p-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-[var(--waccent)]/15 text-[var(--waccent)] flex items-center justify-center shrink-0 mt-0.5">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="m-0 text-[14px] font-bold text-[var(--wink)]">{ev.title}</h4>
                  <p className="mt-0.5 mb-1 text-[12px] font-semibold text-[var(--waccent)]">
                    {ev.when}
                  </p>
                  <p className="m-0 text-[12px] text-[var(--wmuted)] leading-[1.5]">
                    {ev.place} — {ev.addr}
                  </p>
                  {ev.maps && (
                    <a
                      href={ev.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold no-underline bg-[var(--waccent)] text-[var(--wbtn-ink)] hover:opacity-90"
                    >
                      <MapPin className="w-3 h-3" />
                      Lihat Lokasi
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <p className="pt-2 text-[11px] text-[var(--wmuted)] border-t border-[var(--wline)] m-0">
            {data.footLabel} · Undangan Wisuda Satu Halaman
          </p>
        </div>
      </div>
    </article>
  );
};
