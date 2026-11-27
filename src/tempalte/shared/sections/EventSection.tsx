import React from 'react';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { useThemedTemplateData } from '../context';
import { SectionFloral } from '../components/FloralDecor';

export const EventSection: React.FC = () => {
  const { data } = useThemedTemplateData();

  const events = [
    {
      label: 'Akad Nikah',
      dayNum: data.event.akadDay,
      dateText: data.event.akadDate,
      timeText: data.event.akadTime,
      placeText: data.event.akadPlace,
      addrText: data.event.akadAddress,
      mapsUrl: data.event.akadMapsUrl || data.event.mapsUrl,
      floral: 'default' as const,
    },
    {
      label: 'Resepsi',
      dayNum: data.event.resepsiDay,
      dateText: data.event.resepsiDate,
      timeText: data.event.resepsiTime,
      placeText: data.event.resepsiPlace,
      addrText: data.event.resepsiAddress,
      mapsUrl: data.event.resepsiMapsUrl || data.event.mapsUrl,
      floral: 'alt' as const,
    },
  ];

  return (
    <section className="relative overflow-hidden py-10 px-5 sm:px-6 text-center">
      <SectionFloral variant="alt" />

      <div className="relative z-[1] max-w-[460px] mx-auto">
        <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)] m-0">
          Rangkaian Acara
        </p>
        <h2 className="font-serif-themed text-[1.8rem] mt-1.5 mb-0 font-bold text-[var(--iink)]">
          Akad &amp; Resepsi
        </h2>
        <div className="rule" />

        <div className="flex flex-col gap-5 mt-6">
          {events.map((ev) => (
            <div
              key={ev.label}
              className="relative overflow-hidden rounded-[26px] border border-[var(--iline)] bg-[var(--isurface)] px-5 py-6 text-center shadow-[0_14px_34px_rgba(0,0,0,0.07)]"
            >
              <div
                className="absolute top-0 inset-x-0 h-1.5"
                style={{ background: 'linear-gradient(90deg, var(--iprimary), var(--iaccent), var(--ideep))' }}
              />
              <SectionFloral variant={ev.floral} />

              <div className="relative z-[1] flex flex-col items-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ibg2)] border border-[var(--iline)] px-3.5 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.24em] text-[var(--iprimary)]">
                  <Calendar className="w-3 h-3 text-[var(--iaccent)]" />
                  {ev.label}
                </span>

                <div className="mt-3 mb-1 w-16 h-16 rounded-2xl bg-[var(--ibg2)] border border-[var(--iline)] flex items-center justify-center shadow-inner">
                  <span className="font-serif-themed text-[2.2rem] font-bold leading-none text-[var(--ideep)]">
                    {ev.dayNum}
                  </span>
                </div>

                <h3 className="font-serif-themed mt-2 mb-1 text-[1.18rem] font-bold text-[var(--iink)]">
                  {ev.dateText}
                </h3>

                <div className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-[var(--iprimary)] bg-[var(--ibg2)]/80 px-3 py-1 rounded-full mt-1">
                  <Clock className="w-3.5 h-3.5 text-[var(--iaccent)]" />
                  <span>{ev.timeText}</span>
                </div>

                <div className="mt-3 text-[0.84rem] text-[var(--isoft)] leading-[1.6] max-w-[34ch]">
                  <p className="font-bold text-[var(--iink)] m-0 inline-flex items-center gap-1.5 justify-center">
                    <MapPin className="w-3.5 h-3.5 text-[var(--iaccent)] shrink-0" />
                    <span>{ev.placeText}</span>
                  </p>
                  {ev.addrText && <p className="mt-1 mb-0">{ev.addrText}</p>}
                </div>

                {ev.mapsUrl && (
                  <a
                    href={ev.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[0.78rem] font-extrabold no-underline bg-[linear-gradient(135deg,var(--iprimary),var(--ideep))] text-[#fdfbf3] shadow-md hover:opacity-95 transition"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    Buka Google Maps
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
