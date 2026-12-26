import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { Language, UI_STRINGS } from '../data/careData';

interface OfflineIndicatorProps {
  lang: Language;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ lang }) => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-5 left-4 right-4 md:left-auto md:right-6 z-40 flex items-center gap-2.5 rounded-xl bg-[#112423] px-4 py-3 text-xs font-medium text-white shadow-lg"
    >
      <WifiOff className="h-4 w-4 shrink-0 text-[#F4C462]" aria-hidden="true" />
      <span>{UI_STRINGS.sections.offlineBanner[lang]}</span>
    </div>
  );
};
