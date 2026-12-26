import React, { useEffect, useState } from 'react';
import {
  X,
  MessageCircle,
  Copy,
  Check,
  ClipboardList,
  Phone,
  Send,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  CATEGORY_THEME,
  Language,
  ServiceItem,
  buildApplicantWhatsAppUrl,
  buildWhatsAppUrl,
  formatDocumentListMessage,
  normalizeIndianMobile,
} from '../data/careData';

interface WhatsAppDocModalProps {
  service: ServiceItem | null;
  lang: Language;
  applicantMobile: string;
  onApplicantMobileChange: (value: string) => void;
  onClose: () => void;
  onOpenChecklist: (serviceId: string) => void;
}

export const WhatsAppDocModal: React.FC<WhatsAppDocModalProps> = ({
  service,
  lang,
  applicantMobile,
  onApplicantMobileChange,
  onClose,
  onOpenChecklist,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!service) return;
    setCopied(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  const theme = CATEGORY_THEME[service.category];
  const mobile10 = normalizeIndianMobile(applicantMobile);
  const hasValidMobile = mobile10.length === 10;
  const applicantWaUrl = buildApplicantWhatsAppUrl(service, lang, mobile10);

  const centreMessage =
    lang === 'gu'
      ? `નમસ્તે, મને *${service.title.gu}* વિશે માહિતી અને અરજી સહાય જોઈએ છે.${hasValidMobile ? `\nમારો મોબાઈલ નંબર: +91 ${mobile10}` : ''}`
      : `Hello, I need help applying for *${service.title.en}*.${hasValidMobile ? `\nMy mobile number: +91 ${mobile10}` : ''}`;
  const centreWaUrl = buildWhatsAppUrl(centreMessage);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatDocumentListMessage(service, lang));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#0F2326]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-doc-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-t-3xl md:rounded-2xl bg-white shadow-2xl border border-[#DCE5E7] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top colorful header band */}
        <div className={`shrink-0 px-5 pt-3 pb-4 border-b border-[#DCE5E7] ${theme.bg}`}>
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#0F2326]/20 md:hidden" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className={`text-xs font-semibold ${theme.accent}`}>
                {CATEGORY_LABELS[service.category][lang]}
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {service.documents.length} {lang === 'gu' ? 'જરૂરી ડોક્યુમેન્ટ્સ' : 'documents'}
                </span>
              </p>
              <h2
                id="wa-doc-title"
                className="mt-1 text-xl font-bold text-[#0F2326] leading-snug"
              >
                {service.title[lang]}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'gu' ? 'બંધ કરો' : 'Close'}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#0F2326] hover:bg-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Document preview list */}
          <div>
            <p className="text-xs font-semibold text-[#465E61] mb-2.5">
              {lang === 'gu'
                ? 'આ યાદી WhatsApp મેસેજમાં મોકલાશે:'
                : 'This list will be sent in the WhatsApp message:'}
            </p>
            <ol className="rounded-xl bg-[#F4F7F8] border border-[#DCE5E7] divide-y divide-[#DCE5E7]">
              {service.documents.map((doc, idx) => (
                <li key={doc.id} className="flex items-start gap-3 px-3.5 py-2.5 text-sm">
                  <span
                    className={`flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-md text-xs font-bold tabular-nums mt-0.5 text-white ${theme.softBar}`}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-[#0F2326] font-medium leading-snug">
                    {doc.label[lang]}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Applicant Mobile Number Input */}
          <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-4 space-y-2.5">
            <label
              htmlFor="applicant-wa-number"
              className="flex items-center gap-2 text-xs font-bold text-[#065F46]"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                {lang === 'gu'
                  ? 'અરજદારનો WhatsApp મોબાઈલ નંબર (10 અંક)'
                  : "Applicant's WhatsApp Mobile Number (10 digits)"}
              </span>
            </label>
            <div className="flex items-center rounded-xl bg-white border border-[#6EE7B7] focus-within:border-[#0E8A4F] focus-within:ring-2 focus-within:ring-[#0E8A4F]/20 overflow-hidden">
              <span className="px-3 py-2.5 text-sm font-semibold text-[#065F46] bg-[#F0FDF4] border-r border-[#A7F3D0] tabular-nums shrink-0">
                +91
              </span>
              <input
                id="applicant-wa-number"
                type="tel"
                inputMode="numeric"
                maxLength={12}
                value={applicantMobile}
                onChange={(e) => onApplicantMobileChange(normalizeIndianMobile(e.target.value))}
                placeholder="98XXXXXXXX"
                className="min-h-[44px] w-full px-3 text-base font-semibold tracking-wide text-[#0F2326] placeholder:text-[#465E61]/55 focus:outline-none tabular-nums"
              />
            </div>
            <p className="text-xs text-[#047857] leading-relaxed">
              {hasValidMobile
                ? lang === 'gu'
                  ? `બટન દબાવતાં જ +91 ${mobile10} પર મેસેજ ખુલશે.`
                  : `Tapping below opens WhatsApp directly to +91 ${mobile10}.`
                : lang === 'gu'
                  ? 'નંબર નાખ્યા વગર પણ દબાવશો તો WhatsApp માંથી કોઈ પણ કોન્ટેક્ટ પસંદ કરી શકશો.'
                  : 'Leave blank to pick any contact directly inside WhatsApp.'}
            </p>
          </div>
        </div>

        {/* Sticky action footer */}
        <div className="shrink-0 px-5 py-4 pb-safe bg-[#F4F7F8] border-t border-[#DCE5E7] space-y-2.5">
          <a
            href={applicantWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0E8A4F] px-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0A6D3E] active:scale-[0.99]"
          >
            <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              {hasValidMobile
                ? lang === 'gu'
                  ? 'અરજદારના WhatsApp માં મોકલો'
                  : 'Send to Applicant WhatsApp'
                : lang === 'gu'
                  ? 'WhatsApp માં યાદી મોકલો'
                  : 'Share List on WhatsApp'}
            </span>
          </a>

          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-white border border-[#DCE5E7] px-2.5 text-xs font-semibold text-[#0F2326] hover:bg-[#ECF2F3] transition-colors cursor-pointer"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-[#0E8A4F] shrink-0" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#0A6660] shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">
                {copied
                  ? lang === 'gu' ? 'કોપી થયું' : 'Copied'
                  : lang === 'gu' ? 'કોપી કરો' : 'Copy'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                const id = service.id;
                onClose();
                onOpenChecklist(id);
              }}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-white border border-[#DCE5E7] px-2.5 text-xs font-semibold text-[#0F2326] hover:bg-[#ECF2F3] transition-colors cursor-pointer"
            >
              <ClipboardList className="h-3.5 w-3.5 text-[#1D4ED8] shrink-0" aria-hidden="true" />
              <span className="truncate">{lang === 'gu' ? 'ચેકલિસ્ટ' : 'Checklist'}</span>
            </button>

            <a
              href={centreWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-white border border-[#DCE5E7] px-2.5 text-xs font-semibold text-[#0F2326] hover:bg-[#ECF2F3] transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#0E8A4F] shrink-0" aria-hidden="true" />
              <span className="truncate">{lang === 'gu' ? 'સેન્ટર' : 'Centre'}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
