import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSavedDashboardData } from '../../dashboard/initialData';
import { formatIndonesianDate } from '../../utils/dateFormat';
import { SAMPLE_DATA_LIMA } from './data';
import type { LimaStoryItem, LimaTemplateDataModel } from './types';

export interface TemplateLimaContextValue {
  isPreview: boolean;
  data: LimaTemplateDataModel;
}

const TemplateLimaContext = createContext<TemplateLimaContextValue>({
  isPreview: true,
  data: SAMPLE_DATA_LIMA,
});

function extractDayNumber(dateStr?: string, fallback = '20'): string {
  if (!dateStr) return fallback;
  const isoMatch = dateStr.match(/^\d{4}-\d{2}-(\d{2})$/);
  if (isoMatch) return isoMatch[1];
  const numMatch = dateStr.match(/\b(\d{1,2})\b/);
  return numMatch ? numMatch[1].padStart(2, '0') : fallback;
}

function formatUpperDateLine(dateStr?: string, fallback = SAMPLE_DATA_LIMA.event.dateLine): string {
  if (!dateStr) return fallback;
  const isoMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const d = new Date(`${dateStr}T00:00:00`);
    const days = ['MINGGU', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'];
    return `${days[d.getDay()]} · ${isoMatch[3]} · ${isoMatch[2]} · ${isoMatch[1]}`;
  }
  return dateStr.toUpperCase();
}

export const TemplateLimaProvider: React.FC<{ isPreview?: boolean; children: React.ReactNode }> = ({
  isPreview = true,
  children,
}) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (isPreview) return;
    const onStorage = () => setTick((t) => t + 1);
    window.addEventListener('storage', onStorage);
    window.addEventListener('ij_dashboard_update', onStorage);
    window.addEventListener('ij-dashboard-updated', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('ij_dashboard_update', onStorage);
      window.removeEventListener('ij-dashboard-updated', onStorage);
    };
  }, [isPreview]);

  void tick;

  let effectiveData: LimaTemplateDataModel = SAMPLE_DATA_LIMA;

  if (!isPreview) {
    const dash = getSavedDashboardData();
    const groomNick = dash.groom.nickName || SAMPLE_DATA_LIMA.groom.nickName;
    const brideNick = dash.bride.nickName || SAMPLE_DATA_LIMA.bride.nickName;
    const rawAkadDate = dash.event.akadDate || dash.event.startDate || dash.event.date;
    const rawResepsiDate = dash.event.resepsiDate || dash.event.endDate || dash.event.date;

    const userStories: LimaStoryItem[] =
      dash.stories && dash.stories.length > 0
        ? dash.stories.map((s) => ({ year: s.year || '2026', title: s.title, story: s.story }))
        : SAMPLE_DATA_LIMA.stories;

    const userGallery =
      dash.gallery && dash.gallery.length > 0
        ? dash.gallery.map((g, idx) => ({
            src: typeof g === 'string' ? g : g.url || g.thumbnail || SAMPLE_DATA_LIMA.coverImg,
            pos: 'center center',
            cap: (typeof g !== 'string' && g.caption) || `Momen ${idx + 1}`,
            wide: idx === 0,
          }))
        : SAMPLE_DATA_LIMA.gallery;

    effectiveData = {
      coverImg: SAMPLE_DATA_LIMA.coverImg,
      secondaryImg: dash.groom.avatar || SAMPLE_DATA_LIMA.secondaryImg,
      groom: {
        mono: groomNick.charAt(0).toUpperCase() || 'A',
        nickName: groomNick,
        fullName: dash.groom.fullName || SAMPLE_DATA_LIMA.groom.fullName,
        parents: dash.groom.parents || SAMPLE_DATA_LIMA.groom.parents,
        avatar: dash.groom.avatar || undefined,
        instagram: dash.groom.instagram ? dash.groom.instagram.replace(/^@/, '') : undefined,
      },
      bride: {
        mono: brideNick.charAt(0).toUpperCase() || 'S',
        nickName: brideNick,
        fullName: dash.bride.fullName || SAMPLE_DATA_LIMA.bride.fullName,
        parents: dash.bride.parents || SAMPLE_DATA_LIMA.bride.parents,
        avatar: dash.bride.avatar || undefined,
        instagram: dash.bride.instagram ? dash.bride.instagram.replace(/^@/, '') : undefined,
      },
      event: {
        dateLine: formatUpperDateLine(rawAkadDate, SAMPLE_DATA_LIMA.event.dateLine),
        caption: dash.event.dateDisplay || SAMPLE_DATA_LIMA.event.caption,
        akadDay: extractDayNumber(rawAkadDate, SAMPLE_DATA_LIMA.event.akadDay),
        akadDate: rawAkadDate
          ? formatIndonesianDate(rawAkadDate) || rawAkadDate
          : dash.event.dateDisplay || SAMPLE_DATA_LIMA.event.akadDate,
        akadTime: dash.event.akadTime || SAMPLE_DATA_LIMA.event.akadTime,
        akadPlace: dash.event.akadPlace || SAMPLE_DATA_LIMA.event.akadPlace,
        akadAddress: dash.event.akadAddress || SAMPLE_DATA_LIMA.event.akadAddress,
        akadMapsUrl: dash.event.akadMapsUrl || dash.event.mapsUrl || SAMPLE_DATA_LIMA.event.mapsUrl,
        resepsiDay: extractDayNumber(rawResepsiDate, SAMPLE_DATA_LIMA.event.resepsiDay),
        resepsiDate: rawResepsiDate
          ? formatIndonesianDate(rawResepsiDate) || rawResepsiDate
          : dash.event.dateDisplay || SAMPLE_DATA_LIMA.event.resepsiDate,
        resepsiTime: dash.event.resepsiTime || SAMPLE_DATA_LIMA.event.resepsiTime,
        resepsiPlace: dash.event.resepsiPlace || SAMPLE_DATA_LIMA.event.resepsiPlace,
        resepsiAddress: dash.event.resepsiAddress || SAMPLE_DATA_LIMA.event.resepsiAddress,
        resepsiMapsUrl: dash.event.resepsiMapsUrl || dash.event.mapsUrl || SAMPLE_DATA_LIMA.event.mapsUrl,
        mapsUrl: dash.event.resepsiMapsUrl || dash.event.akadMapsUrl || dash.event.mapsUrl || SAMPLE_DATA_LIMA.event.mapsUrl,
      },
      stories: userStories,
      banks:
        dash.bankAccounts && dash.bankAccounts.length > 0
          ? dash.bankAccounts.map((b) => ({ bank: b.bank, num: b.number, name: b.holder }))
          : [],
      giftAddress: dash.giftAddress?.address ? dash.giftAddress : undefined,
      gallery: userGallery,
      wishes: SAMPLE_DATA_LIMA.wishes,
    };
  }

  return (
    <TemplateLimaContext.Provider value={{ isPreview, data: effectiveData }}>
      {children}
    </TemplateLimaContext.Provider>
  );
};

export const useTemplateLimaData = () => useContext(TemplateLimaContext);
