import React, { useState, useEffect, useRef } from 'react';
import './lima.css';
import { TemplateLimaProvider, useTemplateLimaData } from './context';
import { LightboxModal } from './components/LightboxModal';
import { CoverSection } from './sections/CoverSection';
import { CoupleSection } from './sections/CoupleSection';
import { EventSection } from './sections/EventSection';
import { LoveStorySection } from './sections/LoveStorySection';
import { GallerySection } from './sections/GallerySection';
import { GiftSection } from './sections/GiftSection';
import { GuestBookSection } from './sections/GuestBookSection';
import { ClosingSection } from './sections/ClosingSection';

export interface TemplateLimaProps {
  isEmbedded?: boolean;
  defaultOpen?: boolean;
  isPreview?: boolean;
  guestName?: string;
}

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

export const RusticPampasTemplate: React.FC<TemplateLimaProps> = ({
  isEmbedded = false,
  defaultOpen = false,
  isPreview = true,
  guestName,
}) => {
  return (
    <TemplateLimaProvider isPreview={isPreview}>
      <TemplateLimaInner isEmbedded={isEmbedded} defaultOpen={defaultOpen} guestNameProp={guestName} />
    </TemplateLimaProvider>
  );
};

const TemplateLimaInner: React.FC<{
  isEmbedded?: boolean;
  defaultOpen?: boolean;
  guestNameProp?: string;
}> = ({ isEmbedded = false, defaultOpen = false, guestNameProp }) => {
  const { data } = useTemplateLimaData();
  const [opened, setOpened] = useState(defaultOpen);
  const [guestName] = useState(() => getGuestNameFromUrl(guestNameProp));
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (isEmbedded) return;
    document.body.style.overflow = opened ? '' : 'hidden';
    if (!opened) window.scrollTo(0, 0);
    return () => {
      document.body.style.overflow = '';
    };
  }, [opened, isEmbedded]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    showToast('Undangan dibuka — selamat datang! 🎉');
    window.setTimeout(() => {
      marqueeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
  };

  const handleReplay = () => {
    setOpened(false);
    coverRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    showToast('Sampul ditutup lagi — klik Buka Undangan untuk memutar ulang');
  };

  const marqueeText = `${data.groom.nickName} ✦ ${data.bride.nickName} ✦ ${data.event.dateLine} ✦ ${data.event.akadPlace} ✦ i say yes ✦ `;

  return (
    <div
      className={
        isEmbedded
          ? 'w-full'
          : opened
          ? 'min-h-screen bg-[#2a1c14] py-4 sm:py-8 px-2 sm:px-4 flex justify-center items-start transition-all duration-500'
          : 'min-h-[100dvh] bg-[#2a1c14] flex justify-center items-stretch'
      }
    >
      <div
        className={`w-full ${
          isEmbedded
            ? 'max-w-full'
            : opened
            ? 'max-w-[470px] sm:rounded-[34px] shadow-[0_30px_80px_rgba(30,40,25,0.45)] border border-black/10'
            : 'max-w-[470px] min-h-[100dvh]'
        } overflow-hidden relative bg-[#faf1e2]`}
      >
        <div className={`tpl-lima text-[15px] ${opened ? 'opened' : ''}`}>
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
                <span className="track font-serif-lima italic text-[0.95rem] text-[var(--iprimary)]">
                  {marqueeText + marqueeText + marqueeText + marqueeText}
                </span>
              </div>

              <CoupleSection />
              <EventSection />
              <LoveStorySection />
              <GallerySection onSelectPhoto={setLightboxSrc} />
              <GiftSection onShowToast={showToast} />
              <GuestBookSection onShowToast={showToast} onReplayCover={handleReplay} />
              <ClosingSection />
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
