import React, { useState, useEffect } from 'react';
import { useWisudaThemedData } from '../context';
import type { WisudaWishItem } from '../types';
import { submitRsvp, getPublicRsvps } from '../../../../services/rsvpService';
import { getSavedDashboardData } from '../../../../dashboard/initialData';

interface WishWallSectionProps {
  onShowToast: (msg: string) => void;
}

const getSlugFromContext = (themeId: string): string => {
  if (typeof window !== 'undefined') {
    const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].trim();
    const path = window.location.pathname.replace(/^\//, '').split('?')[0].trim();
    const s = hash || path;
    if (s && !['invitation', 'dashboard', themeId, 'landing'].includes(s) && !s.startsWith('wisuda-')) {
      return s;
    }
  }
  return getSavedDashboardData().slug || '';
};

export const WishWallSection: React.FC<WishWallSectionProps> = ({ onShowToast }) => {
  const { isPreview, data } = useWisudaThemedData();
  const [wishes, setWishes] = useState<WisudaWishItem[]>(data.wishes);
  const [name, setName] = useState('');
  const [att, setAtt] = useState<'Hadir' | 'Berhalangan'>('Hadir');
  const [msg, setMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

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
              att: m.status === 'tidak' ? 'Berhalangan' : 'Hadir',
              msg: m.message,
            }))
          );
        }
      })
      .catch(() => {});
  }, [isPreview, data.id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    const cleanName = name.trim();
    const cleanMsg = msg.trim();
    if (!cleanName || !cleanMsg) {
      onShowToast('Mohon isi nama dan ucapan terlebih dahulu 🙏');
      return;
    }

    setSubmitting(true);
    setWishes((prev) => [{ name: cleanName, att, msg: cleanMsg }, ...prev]);

    const slug = getSlugFromContext(data.id);
    try {
      const res = await submitRsvp({
        slug,
        name: cleanName,
        pax: 1,
        status: att,
        message: cleanMsg,
      });
      onShowToast(
        res.status
          ? `Terima kasih ${cleanName}! Ucapan tersimpan ke database 🎓`
          : `Terima kasih ${cleanName}! Ucapan ditambahkan 🎓`
      );
    } catch {
      onShowToast(`Terima kasih ${cleanName}! Ucapan ditambahkan 🎓`);
    } finally {
      setSubmitting(false);
      setName('');
      setMsg('');
    }
  };

  return (
    <section className="mt-6 rounded-[24px] border border-[var(--wline)] bg-[var(--wsurface)] p-5 sm:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.22)]">
      <div className="text-center mb-4">
        <h3 className="wisuda-serif text-[1.3rem] font-bold m-0 text-[var(--wink)]">
          Konfirmasi &amp; Ucapan Selamat
        </h3>
        <p className="text-[12.5px] text-[var(--wmuted)] mt-1 mb-0">
          Kirim doa dan ucapan terbaik untuk kelulusan {data.name}.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3 text-left">
        <label className="grid gap-1 text-[12px] font-bold text-[var(--wmuted)]">
          Nama Lengkap
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Keluarga Budi / Sahabat Kampus"
            className="w-full rounded-xl border border-[var(--wline)] bg-[var(--wbg)]/70 px-3.5 py-2.5 text-[13.5px] text-[var(--wink)] outline-none focus:border-[var(--waccent)]"
          />
        </label>

        <label className="grid gap-1 text-[12px] font-bold text-[var(--wmuted)]">
          Konfirmasi Kehadiran
          <select
            value={att}
            onChange={(e) => setAtt(e.target.value as 'Hadir' | 'Berhalangan')}
            className="w-full rounded-xl border border-[var(--wline)] bg-[var(--wbg)]/70 px-3.5 py-2.5 text-[13.5px] text-[var(--wink)] outline-none focus:border-[var(--waccent)]"
          >
            <option value="Hadir">InsyaAllah Hadir</option>
            <option value="Berhalangan">Berhalangan Hadir</option>
          </select>
        </label>

        <label className="grid gap-1 text-[12px] font-bold text-[var(--wmuted)]">
          Ucapan &amp; Doa
          <textarea
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Selamat wisuda! Semoga ilmunya berkah dan sukses selalu..."
            rows={3}
            className="w-full rounded-xl border border-[var(--wline)] bg-[var(--wbg)]/70 px-3.5 py-2.5 text-[13.5px] text-[var(--wink)] outline-none focus:border-[var(--waccent)] resize-y"
          />
        </label>

        <button
          type="submit"
          disabled={submitting}
          className="mt-1 w-full rounded-xl border-0 py-3 px-4 font-extrabold text-[13.5px] cursor-pointer bg-[linear-gradient(135deg,var(--waccent2),var(--waccent))] text-[var(--wbtn-ink)] shadow-md hover:opacity-95 disabled:opacity-60"
        >
          {submitting ? 'Mengirim...' : 'Kirim Ucapan 🎓'}
        </button>
      </form>

      <div className="mt-5 grid gap-2.5 text-left">
        {wishes.map((w, idx) => (
          <div
            key={`${w.name}-${idx}`}
            className="rounded-2xl border border-[var(--wline)] bg-[var(--wbg)]/60 p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <strong className="text-[13px] text-[var(--wink)]">{w.name}</strong>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.08em] text-[var(--waccent)]">
                {w.att}
              </span>
            </div>
            <p className="mt-1 mb-0 text-[12.5px] text-[var(--wmuted)] leading-[1.55]">{w.msg}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
