import React, { useEffect } from 'react';
import {
  X,
  Check,
  Bookmark,
  MessageCircle,
  Clock,
  Globe,
  Users,
  Send,
} from 'lucide-react';
import {
  Language,
  ServiceItem,
  UI_STRINGS,
  CATEGORY_LABELS,
  CATEGORY_THEME,
  buildWhatsAppUrl,
} from '../data/careData';

interface ServiceSheetProps {
  service: ServiceItem | null;
  lang: Language;
  checkedDocs: Record<string, boolean>;
  isSaved: boolean;
  onClose: () => void;
  onToggleDoc: (docId: string) => void;
  onToggleSave: (serviceId: string) => void;
  onSendToApplicant: (serviceId: string) => void;
}

export const ServiceSheet: React.FC<ServiceSheetProps> = ({
  service,
  lang,
  checkedDocs,
  isSaved,
  onClose,
  onToggleDoc,
  onToggleSave,
  onSendToApplicant,
}) => {
  useEffect(() => {
    if (!service) return;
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
  const readyCount = service.documents.filter((d) => checkedDocs[d.id]).length;
  const totalCount = service.documents.length;

  const readyDocs = service.documents
    .filter((d) => checkedDocs[d.id])
    .map((d) => d.label[lang]);
  const pendingDocs = service.documents
    .filter((d) => !checkedDocs[d.id])
    .map((d) => d.label[lang]);

  const message =
    lang === 'gu'
      ? `નમસ્તે, મને *${service.title.gu}* વિશે માહિતી અને અરજી સહાય જોઈએ છે.\n\nતૈયાર દસ્તાવેજો (${readyCount}/${totalCount}): ${readyDocs.length ? readyDocs.join(', ') : 'હજી ચેક કરવાના બાકી'}\nબાકી દસ્તાવેજો: ${pendingDocs.length ? pendingDocs.join(', ') : 'બધા તૈયાર છે'}`
      : `Hello, I need guidance and application support for *${service.title.en}*.\n\nReady documents (${readyCount}/${totalCount}): ${readyDocs.length ? readyDocs.join(', ') : 'None checked yet'}\nPending documents: ${pendingDocs.length ? pendingDocs.join(', ') : 'All ready'}`;

  const whatsappUrl = buildWhatsAppUrl(message);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-[#0F2326]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-sheet-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-xl flex-col rounded-t-3xl md:rounded-2xl bg-white shadow-2xl border border-[#DCE5E7] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top colorful header */}
        <div className={`shrink-0 px-5 pt-3 pb-4 border-b border-[#DCE5E7] ${theme.bg}`}>
          <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#0F2326]/20 md:hidden" aria-hidden="true" />
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className={`text-xs font-semibold ${theme.accent}`}>
                {CATEGORY_LABELS[service.category][lang]}
                <span className="mx-1.5" aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {readyCount}/{totalCount} {lang === 'gu' ? 'તૈયાર' : 'ready'}
                </span>
              </p>
              <h2
                id="service-sheet-title"
                className="mt-1 text-xl font-bold text-[#0F2326] leading-snug"
              >
                {service.title[lang]}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_STRINGS.actions.close[lang]}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-[#0F2326] hover:bg-white transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
          <p className="text-sm sm:text-[15px] text-[#465E61] leading-relaxed">
            {service.description[lang]}
          </p>

          {/* Compact Details Grid */}
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#DCE5E7] py-4 text-sm">
            <div className="flex items-start gap-2.5 sm:block">
              <Globe className={`h-4 w-4 ${theme.icon} mt-0.5 sm:mb-1.5 shrink-0`} aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#465E61]">{UI_STRINGS.sections.portalLabel[lang]}</dt>
                <dd className="font-semibold text-[#0F2326] mt-0.5">{service.portal[lang]}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5 sm:block">
              <Users className={`h-4 w-4 ${theme.icon} mt-0.5 sm:mb-1.5 shrink-0`} aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#465E61]">{UI_STRINGS.sections.eligibilityLabel[lang]}</dt>
                <dd className="font-semibold text-[#0F2326] mt-0.5">{service.eligibility[lang]}</dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5 sm:block">
              <Clock className={`h-4 w-4 ${theme.icon} mt-0.5 sm:mb-1.5 shrink-0`} aria-hidden="true" />
              <div>
                <dt className="text-xs text-[#465E61]">{UI_STRINGS.sections.timeLabel[lang]}</dt>
                <dd className="font-semibold text-[#0F2326] mt-0.5">{service.estimatedTime[lang]}</dd>
              </div>
            </div>
          </dl>

          {/* Interactive Document Checklist */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-semibold text-[#0F2326]">
                {UI_STRINGS.sections.documentsTitle[lang]}
              </h3>
              <span className={`text-xs font-bold tabular-nums ${theme.accent}`}>
                {readyCount}/{totalCount}
              </span>
            </div>

            <div className="h-2 w-full rounded-full bg-[#ECF2F3] overflow-hidden mb-4">
              <div
                className={`h-full rounded-full ${theme.softBar} transition-transform duration-200 origin-left`}
                style={{ transform: `scaleX(${totalCount > 0 ? readyCount / totalCount : 0})` }}
              />
            </div>

            <ul className="divide-y divide-[#DCE5E7] border-y border-[#DCE5E7]">
              {service.documents.map((doc) => {
                const isChecked = !!checkedDocs[doc.id];
                return (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => onToggleDoc(doc.id)}
                      className="flex min-h-[52px] w-full items-center gap-3.5 py-3 text-left transition-colors hover:bg-[#F4F7F8] px-1 cursor-pointer"
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isChecked
                            ? `${theme.softBar} border-transparent text-white`
                            : 'bg-white border-[#B9C8C5] text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="h-3.5 w-3.5 stroke-[3]" />
                      </span>
                      <span
                        className={`text-sm leading-snug ${
                          isChecked ? 'text-[#465E61] line-through' : 'text-[#0F2326] font-medium'
                        }`}
                      >
                        {doc.label[lang]}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Sticky Sheet Footer */}
        <div className="shrink-0 px-5 py-4 pb-safe bg-[#F4F7F8] border-t border-[#DCE5E7] space-y-2.5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onToggleSave(service.id)}
              aria-label={
                isSaved
                  ? UI_STRINGS.actions.savedService[lang]
                  : UI_STRINGS.actions.saveService[lang]
              }
              className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold border transition-colors shrink-0 cursor-pointer ${
                isSaved
                  ? `${theme.bg} ${theme.border} ${theme.accent}`
                  : 'bg-white border-[#DCE5E7] text-[#0F2326] hover:bg-[#ECF2F3]'
              }`}
            >
              <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span className="hidden sm:inline">
                {isSaved ? UI_STRINGS.actions.savedService[lang] : UI_STRINGS.actions.saveService[lang]}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                const id = service.id;
                onClose();
                onSendToApplicant(id);
              }}
              className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E8A4F] px-4 text-sm font-bold text-white transition-colors hover:bg-[#0A6D3E] active:scale-[0.99] cursor-pointer"
            >
              <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {lang === 'gu' ? 'મારા WhatsApp માં યાદી મેળવો' : 'Get List on My WhatsApp'}
              </span>
            </button>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-white border border-[#DCE5E7] px-4 text-xs font-semibold text-[#0F2326] transition-colors hover:bg-[#ECF2F3]"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#0E8A4F]" aria-hidden="true" />
            <span className="truncate">{UI_STRINGS.actions.sendInquiry[lang]}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
