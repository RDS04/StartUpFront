import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSavedDashboardData } from '../../dashboard/initialData';
import { formatIndonesianDate } from '../../utils/dateFormat';
import { SAMPLE_DATA_ENAM } from './data';
import type { EnamBankItem, EnamTemplateDataModel } from './types';

export interface TemplateEnamContextValue {
  isPreview: boolean;
  data: EnamTemplateDataModel;
}

const TemplateEnamContext = createContext<TemplateEnamContextValue>({
  isPreview: true,
  data: SAMPLE_DATA_ENAM,
});

function extractDayNumber(dateStr?: string, fallback = '13'): string {
  if (!dateStr) return fallback;
  const isoMatch = dateStr.match(/^\d{4}-\d{2}-(\d{2})$/);
  if (isoMatch) return isoMatch[1];
  const numMatch = dateStr.match(/\b(\d{1,2})\b/);
  return numMatch ? numMatch[1].padStart(2, '0') : fallback;
}

function formatUpperDateLine(dateStr?: string, fallback = SAMPLE_DATA_ENAM.event.dateLine): string {
  if (!dateStr) return fallback;
  const isoMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const d = new Date(`${dateStr}T00:00:00`);
    const days = ['MINGGU', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'];
    return `${days[d.getDay()]} · ${isoMatch[3]} · ${isoMatch[2]} · ${isoMatch[1]}`;
  }
  return dateStr.toUpperCase();
}

export const TemplateEnamProvider: React.FC<{ isPreview?: boolean; children: React.ReactNode }> = ({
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

  let effectiveData: EnamTemplateDataModel = SAMPLE_DATA_ENAM;

  if (!isPreview) {
    const dash = getSavedDashboardData();
    const groomNick = dash.groom.nickName || SAMPLE_DATA_ENAM.groom.nickName;
    const brideNick = dash.bride.nickName || SAMPLE_DATA_ENAM.bride.nickName;
    const rawAkadDate = dash.event.akadDate || dash.event.startDate || dash.event.date;
    const rawResepsiDate = dash.event.resepsiDate || dash.event.endDate || dash.event.date;
    const targetDateStr = dash.event.endDate || dash.event.startDate || dash.event.date || '2027-02-13';
    const targetTimeStr = dash.event.countdownTime || dash.event.startTime || '08:00';

    const userBanks: EnamBankItem[] =
      dash.bankAccounts && dash.bankAccounts.length > 0
        ? dash.bankAccounts.map((b) => ({
            bank: b.bank,
            num: b.number,
            name: `a.n. ${b.holder}`,
          }))
        : SAMPLE_DATA_ENAM.banks;

    const userGallery =
      dash.gallery && dash.gallery.length > 0
        ? dash.gallery.map((g, idx) => ({
            src: typeof g === 'string' ? g : g.url || g.thumbnail || SAMPLE_DATA_ENAM.coverImg,
            pos: 'center center',
            cap: (typeof g !== 'string' && g.caption) || `Momen ${idx + 1}`,
            wide: idx === 0,
          }))
        : SAMPLE_DATA_ENAM.gallery;

    effectiveData = {
      coverImg: SAMPLE_DATA_ENAM.coverImg,
      secondaryImg: dash.groom.avatar || SAMPLE_DATA_ENAM.secondaryImg,
      groom: {
        mono: groomNick.charAt(0).toUpperCase() || 'R',
        nickName: groomNick,
        fullName: dash.groom.fullName || SAMPLE_DATA_ENAM.groom.fullName,
        parents: dash.groom.parents || SAMPLE_DATA_ENAM.groom.parents,
        avatar: dash.groom.avatar || undefined,
        instagram: dash.groom.instagram ? dash.groom.instagram.replace(/^@/, '') : undefined,
      },
      bride: {
        mono: brideNick.charAt(0).toUpperCase() || 'N',
        nickName: brideNick,
        fullName: dash.bride.fullName || SAMPLE_DATA_ENAM.bride.fullName,
        parents: dash.bride.parents || SAMPLE_DATA_ENAM.bride.parents,
        avatar: dash.bride.avatar || undefined,
        instagram: dash.bride.instagram ? dash.bride.instagram.replace(/^@/, '') : undefined,
      },
      event: {
        dateLine: formatUpperDateLine(rawAkadDate, SAMPLE_DATA_ENAM.event.dateLine),
        targetIso: `${targetDateStr}T${targetTimeStr}:00+07:00`,
        caption: dash.event.dateDisplay || SAMPLE_DATA_ENAM.event.caption,
        venueShort: dash.event.resepsiPlace || dash.event.akadPlace || SAMPLE_DATA_ENAM.event.venueShort,
        akadDay: extractDayNumber(rawAkadDate, SAMPLE_DATA_ENAM.event.akadDay),
        akadDate: rawAkadDate
          ? formatIndonesianDate(rawAkadDate) || rawAkadDate
          : dash.event.dateDisplay || SAMPLE_DATA_ENAM.event.akadDate,
        akadTime: dash.event.akadTime || SAMPLE_DATA_ENAM.event.akadTime,
        akadPlace: dash.event.akadPlace || SAMPLE_DATA_ENAM.event.akadPlace,
        akadAddress: dash.event.akadAddress || SAMPLE_DATA_ENAM.event.akadAddress,
        akadMapsUrl: dash.event.akadMapsUrl || dash.event.mapsUrl || SAMPLE_DATA_ENAM.event.mapsUrl,
        resepsiDay: extractDayNumber(rawResepsiDate, SAMPLE_DATA_ENAM.event.resepsiDay),
        resepsiDate: rawResepsiDate
          ? formatIndonesianDate(rawResepsiDate) || rawResepsiDate
          : dash.event.dateDisplay || SAMPLE_DATA_ENAM.event.resepsiDate,
        resepsiTime: dash.event.resepsiTime || SAMPLE_DATA_ENAM.event.resepsiTime,
        resepsiPlace: dash.event.resepsiPlace || SAMPLE_DATA_ENAM.event.resepsiPlace,
        resepsiAddress: dash.event.resepsiAddress || SAMPLE_DATA_ENAM.event.resepsiAddress,
        resepsiMapsUrl: dash.event.resepsiMapsUrl || dash.event.mapsUrl || SAMPLE_DATA_ENAM.event.mapsUrl,
        mapsUrl: dash.event.resepsiMapsUrl || dash.event.akadMapsUrl || dash.event.mapsUrl || SAMPLE_DATA_ENAM.event.mapsUrl,
      },
      banks: userBanks,
      giftAddress: dash.giftAddress?.address ? dash.giftAddress : undefined,
      gallery: userGallery,
      wishes: SAMPLE_DATA_ENAM.wishes,
    };
  }

  return (
    <TemplateEnamContext.Provider value={{ isPreview, data: effectiveData }}>
      {children}
    </TemplateEnamContext.Provider>
  );
};

export const useTemplateEnamData = () => useContext(TemplateEnamContext);
