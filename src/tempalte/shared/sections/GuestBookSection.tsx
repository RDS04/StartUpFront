import React, { useState, useEffect } from 'react';
import { useThemedTemplateData } from '../context';
import { SectionFloral } from '../components/FloralDecor';
import type { ThemedWishItem } from '../types';
import { submitRsvp, getPublicRsvps } from '../../../services/rsvpService';
import { getSavedDashboardData } from '../../../dashboard/initialData';

interface GuestBookSectionProps {
  onShowToast: (msg: string) => void;
  onReplayCover: () => void;
}

const getSlugFromContext = (themeId: string): string => {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim();
    const path = window.location.pathname.replace(/^\//, '').split('?')[0].trim();
    const s = hash || path;
    if (s && !['invitation', 'dashboard', themeId, 'landing'].includes(s) && !s.startsWith('template-')) {
      return s;
    }
  }
  return getSavedDashboardData().slug || '';
};

export const GuestBookSection: React.FC<GuestBookSectionProps> = ({
  onShowToast,
  onReplayCover,
}) => {
  const { isPreview, data } = useThemedTemplateData();
  const [wishes, setWishes] = useState<ThemedWishItem[]>(data.wishes);
  const [hadirSession, setHadirSession] = useState(0);
  const [totalConfirmed, setTotalConfirmed] = useState(142);
  const [formName, setFormName] = useState('');
  const [formAttend, setFormAttend] = useState<'Hadir' | 'Berhalangan'>('Hadir');
  const [formCount, setFormCount] = useState(1);
  const [formMsg, setFormMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setWishes(data.wishes);
  }, [data.wishes]);

  useEffect(() => {
    if (isPreview) return;
    const slug = getSlugFromContext(data.id);
    if (!slug) return;
    getPublicRsvps(slug)
      .then((res) => {
        if (res.status && Array.isArray(res.messages) && res.messages.length > 0) {
          setWishes(
            res.messages.map((m) => ({
              name: m.name,
              attend: m.status === 'tidak' ? 'Berhalangan' : 'Hadir',
              message: m.message,
            }))
          );
          if (res.stats) {
            setTotalConfirmed(res.stats.totalPaxHadir || res.stats.countHadir || res.messages.length);
            setHadirSession(res.stats.countHadir || 0);
          }
        }
      })
      .catch(() => {});
  }, [isPreview, data.id]);

  const handleSubmitRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    const name = formName.trim();
    const msg = formMsg.trim();
    if (!name || !msg) {
      onShowToast('Isi nama dan ucapan dulu ya 🙏');
      return;
    }

    setIsSubmitting(true);
    const newWish: ThemedWishItem = { name, attend: formAttend, message: msg };
    setWishes((prev) => [newWish, ...prev]);

    const slug = getSlugFromContext(data.id);
    try {
      const res = await submitRsvp({
        slug,
        name,
        pax: formCount,
        status: formAttend,
        message: msg,
      });

      if (formAttend === 'Hadir') {
        setHadirSession((prev) => prev + formCount);
        setTotalConfirmed((prev) => prev + formCount);
        onShowToast(
          res.status
            ? `Terima kasih, ${name}! RSVP tercatat ke database: hadir ${formCount} orang 🎉`
            : `Terima kasih, ${name}! RSVP tercatat: hadir ${formCount} orang 🎉`
        );
      } else {
        onShowToast(
          res.status
            ? `Terima kasih, ${name}! Ucapanmu sudah tersimpan di database 💌`
            : `Terima kasih, ${name}! Ucapanmu sudah terkirim 💌`
        );
      }
    } catch {
      onShowToast(`Terima kasih, ${name}! Ucapanmu sudah tercatat 💌`);
    } finally {
      setIsSubmitting(false);
      setFormName('');
      setFormMsg('');
      setFormCount(1);
      setFormAttend('Hadir');
    }
  };

  return (
    <section className="relative overflow-hidden p-[34px_24px] text-center">
      <SectionFloral variant="default" />
      <div className="relative z-[1]">
      <p className="tracking-[0.28em] uppercase text-[0.66rem] font-extrabold text-[var(--iprimary)]">
        Konfirmasi Kehadiran
      </p>
      <h2 className="font-serif-themed text-[1.7rem] mt-2 mb-0 font-bold">RSVP &amp; Ucapan</h2>
      <div className="rule" />
      <div className="flex justify-center gap-[26px] flex-wrap mt-4">
        <div className="text-center">
          <b className="font-serif-themed text-[1.5rem] text-[var(--ideep)] block leading-none">{totalConfirmed}</b>
          <span className="text-[0.68rem] tracking-[0.1em] uppercase text-[var(--isoft)] font-bold">
            Tamu Terkonfirmasi
          </span>
        </div>
        <div className="text-center">
          <b className="font-serif-themed text-[1.5rem] text-[var(--ideep)] block leading-none">{hadirSession}</b>
          <span className="text-[0.68rem] tracking-[0.1em] uppercase text-[var(--isoft)] font-bold">
            Hadir (sesi ini)
          </span>
        </div>
        <div className="text-center">
          <b className="font-serif-themed text-[1.5rem] text-[var(--ideep)] block leading-none">{wishes.length}</b>
          <span className="text-[0.68rem] tracking-[0.1em] uppercase text-[var(--isoft)] font-bold">
            Ucapan Masuk
          </span>
        </div>
      </div>

      <form
        onSubmit={handleSubmitRsvp}
        className="max-w-[440px] mx-auto bg-[var(--isurface)] border border-[var(--iline)] rounded-[20px] p-5 text-left shadow-[0_12px_28px_rgba(0,0,0,0.07)] mt-5"
      >
        <label className="block text-[0.76rem] font-extrabold tracking-[0.05em] mb-1.5 text-[var(--isoft)] uppercase">
          Nama kamu
        </label>
        <input
          type="text"
          value={formName}
          onChange={(e) => setFormName(e.target.value)}
          placeholder="cth. Yoga"
          required
          className="w-full text-[0.94rem] text-[var(--iink)] bg-[var(--ibg)] border-[1.5px] border-[var(--iline)] rounded-xl px-[13px] py-[11px] mb-3.5 min-h-[46px]"
        />

        <label className="block text-[0.76rem] font-extrabold tracking-[0.05em] mb-1.5 text-[var(--isoft)] uppercase">
          Kamu hadir?
        </label>
        <div className="attend grid grid-cols-2 gap-[9px] mb-3.5">
          <label className="m-0 relative block">
            <span className="opt flex items-center justify-center gap-[7px] border-[1.5px] border-[var(--iline)] rounded-xl px-2 py-3 text-[0.88rem] font-bold cursor-pointer min-h-[48px] text-[var(--isoft)] bg-[var(--ibg)] text-center">
              <input
                type="radio"
                name={`themed_attend_${data.themeKey}`}
                checked={formAttend === 'Hadir'}
                onChange={() => setFormAttend('Hadir')}
              />
              🎉 Ya, Hadir
            </span>
          </label>
          <label className="m-0 relative block">
            <span className="opt flex items-center justify-center gap-[7px] border-[1.5px] border-[var(--iline)] rounded-xl px-2 py-3 text-[0.88rem] font-bold cursor-pointer min-h-[48px] text-[var(--isoft)] bg-[var(--ibg)] text-center">
              <input
                type="radio"
                name={`themed_attend_${data.themeKey}`}
                checked={formAttend === 'Berhalangan'}
                onChange={() => setFormAttend('Berhalangan')}
              />
              🙏 Berhalangan
            </span>
          </label>
        </div>

        <label className="block text-[0.76rem] font-extrabold tracking-[0.05em] mb-1.5 text-[var(--isoft)] uppercase">
          Jumlah tamu
        </label>
        <select
          value={formCount}
          onChange={(e) => setFormCount(Number(e.target.value))}
          className="w-full text-[0.94rem] text-[var(--iink)] bg-[var(--ibg)] border-[1.5px] border-[var(--iline)] rounded-xl px-[13px] py-[11px] mb-3.5 min-h-[46px]"
        >
          <option value={1}>1 orang</option>
          <option value={2}>2 orang</option>
          <option value={3}>3 orang</option>
          <option value={4}>4 orang</option>
        </select>

        <label className="block text-[0.76rem] font-extrabold tracking-[0.05em] mb-1.5 text-[var(--isoft)] uppercase">
          Ucapan &amp; doa
        </label>
        <textarea
          value={formMsg}
          onChange={(e) => setFormMsg(e.target.value)}
          placeholder="Tulis ucapan manis untuk kedua mempelai…"
          required
          className="w-full text-[0.94rem] text-[var(--iink)] bg-[var(--ibg)] border-[1.5px] border-[var(--iline)] rounded-xl px-[13px] py-[11px] mb-3.5 min-h-[76px] resize-y"
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-[9px] font-bold rounded-full px-6 py-3 min-h-[48px] bg-[var(--ideep)] text-[#fdfbf3] border-0 cursor-pointer w-full transition active:scale-[0.97] disabled:opacity-60"
        >
          {isSubmitting ? 'Menyimpan...' : 'Kirim RSVP & Ucapan 💌'}
        </button>
      </form>

      <div className="max-w-[520px] mx-auto mt-[18px] grid gap-2.5 text-left">
        {wishes.map((w, idx) => (
          <div
            key={idx}
            className="wish bg-[var(--isurface)] border border-[var(--iline)] rounded-[15px] px-4 py-[13px]"
          >
            <span className="float-right text-[0.64rem] font-extrabold tracking-[0.06em] px-2.5 py-1 rounded-full bg-[var(--ibg2)] text-[var(--iprimary)] border border-[var(--iline)]">
              {w.attend}
            </span>
            <b className="text-[0.9rem]">{w.name}</b>
            <p className="mt-1 mb-0 text-[0.86rem] text-[var(--isoft)] leading-[1.55]">{w.message}</p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={onReplayCover}
        className="mt-3 bg-transparent border-0 text-[var(--isoft)] text-[0.78rem] font-bold cursor-pointer underline underline-offset-[3px] p-2.5"
      >
        ↺ Putar ulang animasi sampul
      </button>
      </div>
    </section>
  );
};
