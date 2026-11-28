import React, { useState, useEffect, useRef } from 'react';
import './animations.css';
import { ThemedTemplateProvider, useThemedTemplateData } from './context';
import type { ThemedTemplateConfig, ThemedTemplateProps } from './types';
import { LightboxModal } from './components/LightboxModal';
import { MusicPlayer } from './components/MusicPlayer';
import { CoverSection } from './sections/CoverSection';
import { CountdownSection } from './sections/CountdownSection';
import { CoupleSection } from './sections/CoupleSection';
import { EventSection } from './sections/EventSection';
import { LoveStorySection } from './sections/LoveStorySection';
import { GallerySection } from './sections/GallerySection';
import { GiftSection } from './sections/GiftSection';
import { GuestBookSection } from './sections/GuestBookSection';
import { ClosingSection } from './sections/ClosingSection';

const MUSIC_BARS = [
  [293.66, 369.99, 440.0, 587.33],
  [220.0, 277.18, 440.0, 554.37],
  [246.94, 293.66, 493.88, 587.33],
  [185.0, 293.66, 369.99, 554.37],
  [196.0, 293.66, 392.0, 587.33],
  [293.66, 369.99, 440.0, 587.33],
  [196.0, 329.63, 392.0, 493.88],
  [220.0, 277.18, 440.0, 554.37],
];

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

export const ThemedInvitation: React.FC<{ config: ThemedTemplateConfig } & ThemedTemplateProps> = ({
  config,
  isEmbedded = false,
  defaultOpen = false,
  isPreview = true,
  guestName,
}) => {
  return (
    <ThemedTemplateProvider config={config} isPreview={isPreview}>
      <ThemedInvitationInner isEmbedded={isEmbedded} defaultOpen={defaultOpen} guestNameProp={guestName} />
    </ThemedTemplateProvider>
  );
};

const ThemedInvitationInner: React.FC<{
  isEmbedded?: boolean;
  defaultOpen?: boolean;
  guestNameProp?: string;
}> = ({ isEmbedded = false, defaultOpen = false, guestNameProp }) => {
  const { data } = useThemedTemplateData();
  const [opened, setOpened] = useState(defaultOpen);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName] = useState(() => getGuestNameFromUrl(guestNameProp));
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLElement>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const musicStepRef = useRef(0);

  useEffect(() => {
    if (isEmbedded) return;
    document.body.style.overflow = opened ? '' : 'hidden';
    if (!opened) window.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened, isEmbedded]);

  useEffect(() => {
    return () => {
      if (musicTimerRef.current) window.clearInterval(musicTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  const playTone = (ctx: AudioContext, freq: number, t: number) => {
    const o = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    const g = ctx.createGain();
    const g2 = ctx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    o2.type = 'triangle';
    o2.frequency.value = freq * 2;
    g2.gain.value = 0.25;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    o.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(ctx.destination);
    o.start(t);
    o2.start(t);
    o.stop(t + 1.2);
    o2.stop(t + 1.2);
  };

  const startMusic = () => {
    if (!data.features.music || musicTimerRef.current) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    if (!audioCtxRef.current) audioCtxRef.current = new AC();
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    setIsPlaying(true);
    const schedule = () => {
      const ctx = audioCtxRef.current;
      if (!ctx) return;
      const bar = MUSIC_BARS[Math.floor(musicStepRef.current / 4) % MUSIC_BARS.length];
      const note = bar[musicStepRef.current % 4];
      playTone(ctx, note, ctx.currentTime + 0.03);
      if (musicStepRef.current % 4 === 0) {
        playTone(ctx, bar[0] / 2, ctx.currentTime + 0.03);
      }
      musicStepRef.current += 1;
    };
    schedule();
    musicTimerRef.current = window.setInterval(schedule, 380);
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
      showToast(data.musicTitle ? `Musik mengalun 🎵 — ${data.musicTitle}` : 'Musik mengalun 🎵 — melodi music-box Canon');
    }
  };

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    showToast('Undangan dibuka — selamat datang! 🎉');
    if (data.features.music) startMusic();
    window.setTimeout(() => {
      marqueeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const handleReplay = () => {
    setOpened(false);
    stopMusic();
    coverRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Sampul ditutup lagi — klik Buka Undangan untuk memutar ulang');
  };

  const marqueeText = `${data.groom.nickName} ✦ ${data.bride.nickName} ✦ ${data.event.dateLine} ✦ ${data.event.venueShort} ✦ i say yes ✦ `;

  return (
    <div
      className={
        isEmbedded
          ? 'w-full'
          : opened
          ? 'min-h-screen py-4 sm:py-8 px-2 sm:px-4 flex justify-center items-start transition-all duration-500'
          : 'min-h-[100dvh] flex justify-center items-stretch'
      }
      style={!isEmbedded ? { background: data.cssVars['--ibg2'] } : undefined}
    >
      <div
        className={`w-full ${
          isEmbedded
            ? 'max-w-full'
            : opened
            ? 'max-w-[470px] sm:rounded-[34px] shadow-[0_30px_80px_rgba(30,40,25,0.45)] border border-black/10'
            : 'max-w-[470px] min-h-[100dvh]'
        } overflow-hidden relative`}
        style={data.cssVars as React.CSSProperties}
      >
        <div className={`tpl-themed text-[15px] ${opened ? 'opened' : ''}`}>
          <CoverSection
            sectionRef={coverRef}
            guestName={guestName}
            opened={opened}
            isEmbedded={isEmbedded}
            onOpen={handleOpen}
          />

          {opened && (
            <div className="animate-in fade-in duration-500">
              <div ref={marqueeRef} className="marquee overflow-hidden border-y border-[var(--iline)] bg-[var(--ibg2)] py-2.5 whitespace-nowrap" aria-hidden="true">
                <span className="track font-serif-themed italic text-[0.95rem] text-[var(--iprimary)]">
                  {marqueeText + marqueeText + marqueeText + marqueeText}
                </span>
              </div>

              {data.features.countdown && <CountdownSection onShowToast={showToast} />}
              <CoupleSection />
              <EventSection />
              {data.features.story && <LoveStorySection />}
              <GallerySection onSelectPhoto={setLightboxSrc} />
              {data.features.amplop && <GiftSection onShowToast={showToast} />}
              <GuestBookSection onShowToast={showToast} onReplayCover={handleReplay} />
              <ClosingSection />
              {data.features.music && (
                <MusicPlayer isPlaying={isPlaying} onToggle={toggleMusic} title={`Musik — ${data.label}`} />
              )}
            </div>
          )}
        </div>
      </div>

      <LightboxModal src={lightboxSrc} onClose={() => setLightboxSrc(null)} />

      {toastMsg && (
        <div
          role="status"
          className="fixed left-1/2 -translate-x-1/2 bottom-[26px] z-[99] bg-[#25301f] text-[#fdfbf3] px-[22px] py-[13px] rounded-full font-bold text-[0.88rem] shadow-[0_16px_40px_rgba(0,0,0,0.35)] max-w-[92vw] text-center"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
};

export function createThemedTemplate(config: ThemedTemplateConfig): React.FC<ThemedTemplateProps> {
  return (props) => <ThemedInvitation config={config} {...props} />;
}
