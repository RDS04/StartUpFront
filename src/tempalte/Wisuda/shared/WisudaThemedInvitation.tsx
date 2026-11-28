import React, { useState, useEffect, useRef } from 'react';
import { MailOpen, GraduationCap } from 'lucide-react';
import './animations.css';
import { WisudaThemedProvider, useWisudaThemedData } from './context';
import type { WisudaThemedConfig, WisudaThemedProps } from './types';
import { PosterSection } from './sections/PosterSection';
import { WishWallSection } from './sections/WishWallSection';
import { MusicPlayer } from './components/MusicPlayer';

const MELODY = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0, 493.88, 523.25];

const getGuestNameFromUrl = (customName?: string): string => {
  if (customName) return customName;
  if (typeof window === 'undefined') return 'Tamu Undangan';
  try {
    const search = window.location.search || window.location.hash.split('?')[1] || '';
    const params = new URLSearchParams(search.startsWith('?') ? search : `?${search}`);
    const to = params.get('to') || params.get('dear') || params.get('kepada');
    if (to && to.trim()) return decodeURIComponent(to.replace(/\+/g, ' '));
  } catch {}
  return 'Tamu Undangan';
};

export const WisudaThemedInvitation: React.FC<{ config: WisudaThemedConfig } & WisudaThemedProps> = ({
  config,
  isEmbedded = false,
  defaultOpen = false,
  isPreview = true,
  guestName,
}) => {
  return (
    <WisudaThemedProvider config={config} isPreview={isPreview}>
      <WisudaThemedInner isEmbedded={isEmbedded} defaultOpen={defaultOpen} guestNameProp={guestName} />
    </WisudaThemedProvider>
  );
};

const WisudaThemedInner: React.FC<{
  isEmbedded?: boolean;
  defaultOpen?: boolean;
  guestNameProp?: string;
}> = ({ isEmbedded = false, defaultOpen = false, guestNameProp }) => {
  const { data } = useWisudaThemedData();
  const [opened, setOpened] = useState(defaultOpen);
  const [isPlaying, setIsPlaying] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [guestName] = useState(() => getGuestNameFromUrl(guestNameProp));
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const noteIdxRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  const playNote = (ctx: AudioContext, freq: number) => {
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.08, t + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 1.7);
  };

  const startMusic = () => {
    if (musicTimerRef.current) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    if (!audioCtxRef.current) audioCtxRef.current = new AC();
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    setIsPlaying(true);
    playNote(audioCtxRef.current, MELODY[0]);
    musicTimerRef.current = window.setInterval(() => {
      if (!audioCtxRef.current) return;
      noteIdxRef.current = (noteIdxRef.current + 1) % MELODY.length;
      playNote(audioCtxRef.current, MELODY[noteIdxRef.current]);
    }, 950);
  };

  const stopMusic = () => {
    if (musicTimerRef.current) {
      window.clearInterval(musicTimerRef.current);
      musicTimerRef.current = null;
    }
    setIsPlaying(false);
  };

  const toggleMusic = () => {
    if (isPlaying) {
      stopMusic();
      showToast('Musik berhenti');
    } else {
      startMusic();
      showToast('Musik wisuda mengalun 🎵');
    }
  };

  const handleOpen = () => {
    setOpened(true);
    startMusic();
  };

  return (
    <div
      className={`wisuda-themed-root w-full relative ${
        isEmbedded
          ? 'min-h-[600px] py-4 px-3'
          : opened
          ? 'min-h-screen py-6 px-3 sm:px-5'
          : 'min-h-[100dvh] flex items-center justify-center p-0 sm:p-4'
      }`}
      style={data.cssVars as React.CSSProperties}
    >
      {!opened ? (
        <div className={`w-full max-w-[440px] mx-auto ${isEmbedded ? 'min-h-[560px]' : 'min-h-[100dvh] sm:min-h-0'} flex items-center justify-center`}>
          <div
            className={`w-full ${isEmbedded ? 'rounded-[24px]' : 'min-h-[100dvh] sm:min-h-0 sm:rounded-[28px]'} overflow-hidden border border-[var(--wline)] shadow-[0_24px_60px_rgba(0,0,0,0.35)] text-center flex flex-col justify-between`}
            style={{ background: data.coverBg }}
          >
            <div className="relative aspect-[4/4.2] overflow-hidden">
              {data.coverImg && (
                <img
                  src={data.coverImg}
                  alt={data.imgAlt}
                  className="w-full h-full object-cover object-top"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute inset-x-5 bottom-6 text-white">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] mb-3">
                  <GraduationCap className="w-3.5 h-3.5" />
                  {data.label}
                </span>
                <h2 className="wisuda-serif text-[1.75rem] font-bold leading-tight m-0 drop-shadow">
                  {data.fullName}
                </h2>
                <p className="mt-1 mb-0 text-[12px] text-white/85">{data.deg}</p>
              </div>
            </div>

            <div className="p-6 bg-[var(--wsurface)] text-[var(--wink)] space-y-4">
              <div className="rounded-2xl border border-[var(--wline)] bg-[var(--wbg)]/60 p-3.5">
                <p className="text-[11px] text-[var(--wmuted)] m-0">Kepada Yth. Bapak/Ibu/Saudara/i</p>
                <p className="text-[15px] font-extrabold text-[var(--wink)] mt-1 mb-0">{guestName}</p>
              </div>
              <button
                type="button"
                onClick={handleOpen}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl border-0 py-3.5 px-5 font-extrabold text-[14px] cursor-pointer bg-[linear-gradient(135deg,var(--waccent2),var(--waccent))] text-[var(--wbtn-ink)] shadow-lg hover:opacity-95"
              >
                <MailOpen className="w-4 h-4" />
                Buka Undangan Wisuda
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-[500px] mx-auto pb-12 animate-in fade-in duration-500">
          <PosterSection guestName={guestName} />
          <WishWallSection onShowToast={showToast} />
          <MusicPlayer isPlaying={isPlaying} isEmbedded={isEmbedded} onToggle={toggleMusic} />
        </div>
      )}

      {toastMsg && (
        <div
          className={`${
            isEmbedded ? 'sticky mx-auto bottom-4' : 'fixed bottom-5 left-1/2 -translate-x-1/2'
          } z-50 max-w-[320px] rounded-full bg-slate-950/90 text-white px-4 py-2 text-[12px] font-semibold shadow-xl text-center`}
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
};
