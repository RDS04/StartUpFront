import React, { createContext, useContext, useState, useEffect } from 'react';
import { getSavedDashboardData } from '../../../dashboard/initialData';
import { formatIndonesianDate } from '../../../utils/dateFormat';
import type { WisudaThemedConfig } from './types';

export interface WisudaThemedContextValue {
  isPreview: boolean;
  data: WisudaThemedConfig;
}

const WisudaThemedContext = createContext<WisudaThemedContextValue | null>(null);

export const WisudaThemedProvider: React.FC<{
  config: WisudaThemedConfig;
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

  let effectiveData: WisudaThemedConfig = config;

  if (!isPreview) {
    const activeDash = getSavedDashboardData();
    const tmplDash = getSavedDashboardData(undefined, config.id);
    const hasTmplCustom = Boolean(
      tmplDash.bride.fullName ||
        tmplDash.bride.nickName ||
        tmplDash.groom.fullName ||
        (tmplDash.gallery && tmplDash.gallery.length > 0)
    );
    const dash = activeDash.activeTemplateId === config.id || !hasTmplCustom ? activeDash : tmplDash;

    const gradFullName = dash.bride.fullName || dash.groom.fullName || config.fullName;
    const gradNick = dash.bride.nickName || dash.groom.nickName || config.name;
    const gradParents = dash.bride.parents || dash.groom.parents;
    const gradPhoto = dash.bride.avatar || dash.groom.avatar || dash.gallery?.[0]?.url || config.coverImg;

    const rawDate = dash.event.akadDate || dash.event.startDate || dash.event.date;
    const targetTime = dash.event.startTime || dash.event.countdownTime || '08:00';
    const resolvedIso = rawDate ? `${rawDate}T${targetTime}:00+07:00` : config.dateISO;

    const dayName = (() => {
      if (!rawDate) return config.dayLabel;
      const d = new Date(`${rawDate}T00:00:00`);
      if (isNaN(d.getTime())) return config.dayLabel;
      const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
      return days[d.getDay()];
    })();

    const customEvents = [...config.events];
    if (dash.event.akadPlace || dash.event.akadTime) {
      customEvents[0] = {
        ...customEvents[0],
        when: dash.event.akadTime || customEvents[0]?.when || '',
        place: dash.event.akadPlace || customEvents[0]?.place || '',
        addr: dash.event.akadAddress || customEvents[0]?.addr || '',
        maps: dash.event.akadMapsUrl || dash.event.mapsUrl || customEvents[0]?.maps || '',
      };
    }
    if (customEvents[1] && (dash.event.resepsiPlace || dash.event.resepsiTime)) {
      customEvents[1] = {
        ...customEvents[1],
        when: dash.event.resepsiTime || customEvents[1].when,
        place: dash.event.resepsiPlace || customEvents[1].place,
        addr: dash.event.resepsiAddress || customEvents[1].addr,
        maps: dash.event.resepsiMapsUrl || dash.event.mapsUrl || customEvents[1].maps,
      };
    }

    effectiveData = {
      ...config,
      coverImg: config.coverImg,
      name: gradNick,
      fullName: gradFullName,
      bio: gradParents ? `${gradParents}.` : config.bio,
      family: gradParents ? `Keluarga Besar ${gradParents}` : config.family,
      dayLabel: dayName,
      dateBig: rawDate ? formatIndonesianDate(rawDate) || rawDate : dash.event.dateDisplay || config.dateBig,
      dateISO: resolvedIso,
      events: customEvents,
    };
  }

  return (
    <WisudaThemedContext.Provider value={{ isPreview, data: effectiveData }}>
      {children}
    </WisudaThemedContext.Provider>
  );
};

export const useWisudaThemedData = (): WisudaThemedContextValue => {
  const ctx = useContext(WisudaThemedContext);
  if (!ctx) {
    throw new Error('useWisudaThemedData must be used inside WisudaThemedProvider');
  }
  return ctx;
};
