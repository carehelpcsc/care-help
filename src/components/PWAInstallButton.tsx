import React, { useState } from 'react';
import { Download, Share, PlusSquare, CheckCircle2, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language, UI_STRINGS } from '../data/careData';

interface PWAInstallButtonProps {
  lang: Language;
  variant?: 'header' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  lang,
  variant = 'header',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'card') {
      return (
        <div className="flex items-center gap-2 text-sm font-medium text-[#0B5D5B]">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{UI_STRINGS.sections.installedStatus[lang]}</span>
        </div>
      );
    }
    return null;
  }

  const handlePress = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  return (
    <>
      {variant === 'header' ? (
        <button
          type="button"
          onClick={handlePress}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#0B5D5B] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#084745] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D5B] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{lang === 'gu' ? 'ઇન્સ્ટોલ' : 'Install'}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={handlePress}
          className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0B5D5B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#084745] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B5D5B] cursor-pointer"
        >
          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {isInstallable
              ? UI_STRINGS.actions.installApp[lang]
              : UI_STRINGS.actions.installGuide[lang]}
          </span>
        </button>
      )}

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#112423]/45 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="install-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-white p-6 pb-8 sm:pb-6 shadow-xl border border-[#DDE5E3]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-[#DDE5E3] sm:hidden" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4">
              <h3 id="install-guide-title" className="text-lg font-semibold text-[#112423]">
                {lang === 'gu' ? 'ફોનમાં એપ ઉમેરો' : 'Add Care Junagadh to Home Screen'}
              </h3>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={UI_STRINGS.actions.close[lang]}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-[#4C6260] hover:bg-[#EDF2F1] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-3 text-sm text-[#4C6260]">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E6F1F0] text-xs font-semibold text-[#0B5D5B] tabular-nums">
                    1
                  </span>
                  <span className="flex flex-wrap items-center gap-1 leading-relaxed">
                    {lang === 'gu'
                      ? 'Safari બ્રાઉઝરમાં નીચે આપેલ Share બટન દબાવો.'
                      : 'Tap the Share button in the Safari toolbar.'}
                    <Share className="inline h-4 w-4 text-[#0B5D5B]" aria-hidden="true" />
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E6F1F0] text-xs font-semibold text-[#0B5D5B] tabular-nums">
                    2
                  </span>
                  <span className="flex flex-wrap items-center gap-1 leading-relaxed">
                    {lang === 'gu'
                      ? 'મેનૂમાં નીચે જઈને "Add to Home Screen" પસંદ કરો.'
                      : 'Scroll down and tap "Add to Home Screen".'}
                    <PlusSquare className="inline h-4 w-4 text-[#0B5D5B]" aria-hidden="true" />
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E6F1F0] text-xs font-semibold text-[#0B5D5B] tabular-nums">
                    3
                  </span>
                  <span className="leading-relaxed">
                    {lang === 'gu'
                      ? 'ઉપર જમણી બાજુ "Add" દબાવો. હવે આ એપ હોમ સ્ક્રીન પર દેખાશે.'
                      : 'Tap "Add" in the top-right corner to place the app on your home screen.'}
                  </span>
                </li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-3 text-sm text-[#4C6260]">
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E6F1F0] text-xs font-semibold text-[#0B5D5B] tabular-nums">
                    1
                  </span>
                  <span className="leading-relaxed">
                    {lang === 'gu'
                      ? 'Chrome અથવા Edge બ્રાઉઝરનું મેનૂ (⋮) ખોલો.'
                      : 'Open your browser menu (⋮) in Chrome or Edge.'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E6F1F0] text-xs font-semibold text-[#0B5D5B] tabular-nums">
                    2
                  </span>
                  <span className="leading-relaxed">
                    {lang === 'gu'
                      ? '"Install app" અથવા "Add to Home screen" પસંદ કરો.'
                      : 'Select "Install app" or "Add to Home screen".'}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E6F1F0] text-xs font-semibold text-[#0B5D5B] tabular-nums">
                    3
                  </span>
                  <span className="leading-relaxed">
                    {lang === 'gu'
                      ? 'એકવાર ઉમેરાયા પછી, ઇન્ટરનેટ વગર પણ દસ્તાવેજોની યાદી અને સમય જોઈ શકાશે.'
                      : 'Once added, launch it like a native app with offline checklist access.'}
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 min-h-[44px] w-full rounded-xl bg-[#EDF2F1] px-4 py-2.5 text-sm font-semibold text-[#112423] hover:bg-[#DDE5E3] transition-colors cursor-pointer"
            >
              {UI_STRINGS.actions.close[lang]}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
