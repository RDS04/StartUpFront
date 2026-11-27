import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSavedDashboardData } from '../../dashboard/initialData';
import { formatIndonesianDate } from '../../utils/dateFormat';
import type { ThemedTemplateConfig, ThemedBankItem, ThemedStoryItem } from './types';

export interface ThemedTemplateContextValue {
  isPreview: boolean;
  data: ThemedTemplateConfig;
}

const ThemedTemplateContext = createContext<ThemedTemplateContextValue | null>(null);

function extractDayNumber(dateStr?: string, fallback = '20'): string {
  if (!dateStr) return fallback;
  const isoMatch = dateStr.match(/^\d{4}-\d{2}-(\d{2})$/);
  if (isoMatch) return isoMatch[1];
  const numMatch = dateStr.match(/\b(\d{1,2})\b/);
  return numMatch ? numMatch[1].padStart(2, '0') : fallback;
}

function formatUpperDateLine(dateStr?: string, fallback = ''): string {
  if (!dateStr) return fallback;
  const isoMatch = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoMatch) {
    const d = new Date(`${dateStr}T00:00:00`);
    const days = ['MINGGU', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'];
    return `${days[d.getDay()]} · ${isoMatch[3]} · ${isoMatch[2]} · ${isoMatch[1]}`;
  }
  return dateStr.toUpperCase();
}

export const ThemedTemplateProvider: React.FC<{
  config: ThemedTemplateConfig;
  isPreview?: boolean;
  children: React.ReactNode;
}> = ({ config, isPreview = true, children }) => {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (isPreview) return;
    const refresh = () => setTick((t) => t + 1);
    window.addEventListener('storage', refresh);
    window.addEventListener('ij-dashboard-updated', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('ij-dashboard-updated', refresh);
    };
  }, [isPreview]);

  void tick;

  let effectiveData: ThemedTemplateConfig = config;

  if (!isPreview) {
    const activeDash = getSavedDashboardData();
    const tmplDash = getSavedDashboardData(undefined, config.id);
    const hasTmplCustom = Boolean(
      tmplDash.groom.nickName ||
        tmplDash.groom.fullName ||
        tmplDash.bride.nickName ||
        tmplDash.bride.fullName ||
        (tmplDash.gallery && tmplDash.gallery.length > 0) ||
        (tmplDash.bankAccounts && tmplDash.bankAccounts.length > 0)
    );
    const dash = activeDash.activeTemplateId === config.id || !hasTmplCustom ? activeDash : tmplDash;

    const groomNick = dash.groom.nickName || config.groom.nickName;
    const brideNick = dash.bride.nickName || config.bride.nickName;
    const rawAkadDate = dash.event.akadDate || dash.event.startDate || dash.event.date;
    const rawResepsiDate = dash.event.resepsiDate || dash.event.endDate || dash.event.date;

    const startDateStr = dash.event.startDate || dash.event.date || '';
    const endDateStr = dash.event.endDate || dash.event.date || '';
    const startTimeStr = dash.event.startTime || '08:00';
    const endTimeStr = dash.event.countdownTime || '11:00';
    const targetType = dash.event.countdownTarget || 'end';

    let resolvedTarget = config.event.targetIso;
    if (startDateStr || endDateStr) {
      if (targetType === 'start' && startDateStr) {
        resolvedTarget = `${startDateStr}T${startTimeStr}:00+07:00`;
      } else if (targetType === 'end' && endDateStr) {
        resolvedTarget = `${endDateStr}T${endTimeStr}:00+07:00`;
      } else if (targetType === 'auto') {
        const now = Date.now();
        const startMs = startDateStr ? new Date(`${startDateStr}T${startTimeStr}:00+07:00`).getTime() : 0;
        const endMs = endDateStr ? new Date(`${endDateStr}T${endTimeStr}:00+07:00`).getTime() : 0;
        if (startMs > now) {
          resolvedTarget = `${startDateStr}T${startTimeStr}:00+07:00`;
        } else if (endMs > 0) {
          resolvedTarget = `${endDateStr}T${endTimeStr}:00+07:00`;
        } else if (startMs > 0) {
          resolvedTarget = `${startDateStr}T${startTimeStr}:00+07:00`;
        }
      } else if (endDateStr) {
        resolvedTarget = `${endDateStr}T${endTimeStr}:00+07:00`;
      } else if (startDateStr) {
        resolvedTarget = `${startDateStr}T${startTimeStr}:00+07:00`;
      }
    }

    const userStories: ThemedStoryItem[] =
      dash.stories && dash.stories.length > 0
        ? dash.stories.map((s) => ({
            year: s.year || '2026',
            chapter: s.chapter || undefined,
            title: s.title,
            story: s.story,
            image: s.image || undefined,
          }))
        : config.stories;

    const userBanks: ThemedBankItem[] =
      dash.bankAccounts && dash.bankAccounts.length > 0
        ? dash.bankAccounts.map((b) => ({
            bank: b.bank,
            num: b.number,
            name: `a.n. ${b.holder}`,
          }))
        : config.banks;

    const userGallery =
      dash.gallery && dash.gallery.length > 0
        ? dash.gallery
            .map((g, idx) => ({
              src: typeof g === 'string' ? g : g.url || g.thumbnail || '',
              pos: 'center center',
              cap: (typeof g !== 'string' && g.caption) || `Momen ${idx + 1}`,
              wide: idx === 0,
            }))
            .filter((item) => Boolean(item.src))
        : config.gallery;

    const akadMaps = dash.event.akadMapsUrl || dash.event.mapsUrl || config.event.mapsUrl;
    const resepsiMaps = dash.event.resepsiMapsUrl || dash.event.mapsUrl || config.event.mapsUrl;

    effectiveData = {
      ...config,
      coverImg: dash.groom.avatar || dash.bride.avatar || config.coverImg,
      musicTitle: dash.musicTitle || config.musicTitle,
      features: {
        countdown: true,
        story: Boolean(userStories && userStories.length > 0),
        amplop: Boolean((userBanks && userBanks.length > 0) || dash.giftAddress?.address),
        music: true,
      },
      groom: {
        mono: groomNick.charAt(0).toUpperCase() || config.groom.mono,
        nickName: groomNick,
        fullName: dash.groom.fullName || config.groom.fullName,
        parents: dash.groom.parents || config.groom.parents,
        avatar: dash.groom.avatar || undefined,
        instagram: dash.groom.instagram ? dash.groom.instagram.replace(/^@/, '') : undefined,
      },
      bride: {
        mono: brideNick.charAt(0).toUpperCase() || config.bride.mono,
        nickName: brideNick,
        fullName: dash.bride.fullName || config.bride.fullName,
        parents: dash.bride.parents || config.bride.parents,
        avatar: dash.bride.avatar || undefined,
        instagram: dash.bride.instagram ? dash.bride.instagram.replace(/^@/, '') : undefined,
      },
      event: {
        dateLine: formatUpperDateLine(rawAkadDate, config.event.dateLine),
        targetIso: resolvedTarget,
        caption: dash.event.dateDisplay || config.event.caption,
        venueShort: dash.event.resepsiPlace || dash.event.akadPlace || config.event.venueShort,
        akadDay: extractDayNumber(rawAkadDate, config.event.akadDay),
        akadDate: rawAkadDate
          ? formatIndonesianDate(rawAkadDate) || rawAkadDate
          : dash.event.dateDisplay || config.event.akadDate,
        akadTime: dash.event.akadTime || config.event.akadTime,
        akadPlace: dash.event.akadPlace || config.event.akadPlace,
        akadAddress: dash.event.akadAddress || config.event.akadAddress,
        akadMapsUrl: akadMaps,
        resepsiDay: extractDayNumber(rawResepsiDate, config.event.resepsiDay),
        resepsiDate: rawResepsiDate
          ? formatIndonesianDate(rawResepsiDate) || rawResepsiDate
          : dash.event.dateDisplay || config.event.resepsiDate,
        resepsiTime: dash.event.resepsiTime || config.event.resepsiTime,
        resepsiPlace: dash.event.resepsiPlace || config.event.resepsiPlace,
        resepsiAddress: dash.event.resepsiAddress || config.event.resepsiAddress,
        resepsiMapsUrl: resepsiMaps,
        mapsUrl: resepsiMaps || akadMaps || config.event.mapsUrl,
      },
      stories: userStories,
      banks: userBanks,
      giftAddress: dash.giftAddress?.address ? dash.giftAddress : config.giftAddress,
      gallery: userGallery.length > 0 ? userGallery : config.gallery,
    };
  }

  return (
    <ThemedTemplateContext.Provider value={{ isPreview, data: effectiveData }}>
      {children}
    </ThemedTemplateContext.Provider>
  );
};

export const useThemedTemplateData = (): ThemedTemplateContextValue => {
  const ctx = useContext(ThemedTemplateContext);
  if (!ctx) {
    throw new Error('useThemedTemplateData must be used inside ThemedTemplateProvider');
  }
  return ctx;
};
