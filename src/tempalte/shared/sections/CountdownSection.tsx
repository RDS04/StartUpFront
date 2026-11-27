import React, { useState, useEffect } from 'react';
import { useThemedTemplateData } from '../context';
import { SectionFloral } from '../components/FloralDecor';

interface CountdownSectionProps {
  onShowToast: (msg: string) => void;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ onShowToast }) => {
  const { data } = useThemedTemplateData();
  const [countdown, setCountdown] = useState({ days: 0, hours: '00', minutes: '00', seconds: '00' });

  useEffect(() => {
    const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
    const targetMs = new Date(data.event.targetIso).getTime();
    const tick = () => {
      const diff = Math.max(0, (isNaN(targetMs) ? Date.now() : targetMs) - Date.now());
      setCountdown({
        days: Math.floor(diff / 864e5),
        hours: pad(Math.floor(diff / 36e5) % 24),
        minutes: pad(Math.floor(diff / 6e4) % 60),
        seconds: pad(Math.floor(diff / 1e3) % 60),
      });
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [data.event.targetIso]);

  const handleDownloadIcs = () => {
    const pad = (n: number) => (n < 10 ? `0${n}` : `${n}`);
    const fmt = (dt: Date) =>
      `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}00Z`;
    const start = new Date(data.event.targetIso);
    const validStart = isNaN(start.getTime()) ? new Date() : start;
    const end = new Date(validStart.getTime() + 2 * 36e5);
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//i say yes//Wedding//ID',
      'BEGIN:VEVENT',
      `UID:${Date.now()}@isayyes`,
      `DTSTAMP:${fmt(new Date())}`,
      `DTSTART:${fmt(validStart)}`,
      `DTEND:${fmt(end)}`,
      `SUMMARY:Pernikahan ${data.groom.nickName} & ${data.bride.nickName}`,
      `LOCATION:${data.event.venueShort}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `save-the-date-${data.themeKey}.ics`;
    document.body.appendChild(a);
    a.click();
    window.setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 400);
    onShowToast('File kalender diunduh — buka untuk menyimpan tanggalnya 📅');
  };

  return (
    <section className="relative overflow-hidden p-[34px_24px] text-center">
      <SectionFloral variant="default" />
      <div className="relative z-[1]">
      <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
        Menghitung Hari Bahagia
      </p>
      <h2 className="font-serif-themed text-[1.7rem] mt-2 mb-0 font-bold">Menuju Hari Pernikahan</h2>
      <div className="rule" />
      <div className="grid grid-cols-4 gap-2.5 max-w-[420px] mx-auto mt-[18px]" role="timer" aria-label="Hitung mundur">
        {[
          { label: 'Hari', val: countdown.days },
          { label: 'Jam', val: countdown.hours },
          { label: 'Menit', val: countdown.minutes },
          { label: 'Detik', val: countdown.seconds },
        ].map((cell) => (
          <div
            key={cell.label}
            className="bg-[var(--isurface)] border border-[var(--iline)] rounded-2xl px-1 pt-[13px] pb-2.5 shadow-[0_8px_20px_rgba(0,0,0,0.07)]"
          >
            <b className="block font-serif-themed text-[1.65rem] leading-none text-[var(--ideep)] [font-variant-numeric:tabular-nums]">
              {cell.val}
            </b>
            <span className="text-[0.64rem] tracking-[0.16em] uppercase text-[var(--isoft)] font-bold">
              {cell.label}
            </span>
          </div>
        ))}
      </div>
      <p className="text-[var(--isoft)] text-[0.88rem] mt-4 mb-0">{data.event.caption}</p>
      <div className="mt-4 flex gap-2.5 justify-center flex-wrap">
        <button
          type="button"
          onClick={handleDownloadIcs}
          className="inline-flex items-center gap-[9px] font-bold rounded-full px-5 py-3 min-h-[46px] bg-[var(--ideep)] text-[#fdfbf3] border-0 cursor-pointer transition active:scale-[0.97] text-xs sm:text-sm"
        >
          📅 Simpan Tanggalnya
        </button>
        <a
          href={data.event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[9px] font-bold rounded-full px-5 py-3 min-h-[46px] no-underline bg-transparent text-[var(--ideep)] border-[1.5px] border-[var(--iline)] text-xs sm:text-sm"
        >
          📍 Lihat Lokasi
        </a>
      </div>
      </div>
    </section>
  );
};
