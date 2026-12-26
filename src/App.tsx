import React, { useEffect, useMemo, useState } from 'react';
import {
  Home,
  LayoutGrid,
  ClipboardCheck,
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Share2,
  Search,
  ChevronRight,
  Copy,
  Check,
  ExternalLink,
  Mail,
  X,
  FileText,
  HardHat,
  HeartHandshake,
  IdCard,
  Trash2,
  Send,
} from 'lucide-react';
import {
  APP_ICON_IMAGE,
  CATEGORY_LABELS,
  CATEGORY_THEME,
  CENTRE_INFO,
  CERTIFICATES_IMAGE,
  HERO_IMAGE,
  Language,
  OPENING_HOURS,
  ServiceCategory,
  ServiceItem,
  SERVICES,
  UI_STRINGS,
  WELFARE_IMAGE,
  buildWhatsAppUrl,
  getCentreOpenStatus,
  normalizeIndianMobile,
} from './data/careData';
import { AppImage } from './components/AppImage';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ServiceSheet } from './components/ServiceSheet';
import { WhatsAppDocModal } from './components/WhatsAppDocModal';

type TabKey = 'home' | 'services' | 'checklist' | 'centre';

const STORAGE_LANG = 'care_jnd_lang';
const STORAGE_DOCS = 'care_jnd_checked_docs';
const STORAGE_SAVED = 'care_jnd_saved_services';
const STORAGE_MOBILE = 'care_jnd_applicant_mobile';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [lang, setLang] = useState<Language>(() => readStorage<Language>(STORAGE_LANG, 'gu'));
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [homeSearchQuery, setHomeSearchQuery] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [waDocServiceId, setWaDocServiceId] = useState<string | null>(null);
  const [applicantMobile, setApplicantMobile] = useState<string>(() =>
    readStorage<string>(STORAGE_MOBILE, '')
  );
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() =>
    readStorage<Record<string, boolean>>(STORAGE_DOCS, {})
  );
  const [savedServiceIds, setSavedServiceIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_SAVED, [])
  );
  const [shareFeedback, setShareFeedback] = useState(false);
  const [copiedCsc, setCopiedCsc] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  // Quick inquiry form state
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryServiceId, setInquiryServiceId] = useState(SERVICES[0].id);
  const [inquiryNote, setInquiryNote] = useState('');

  // Re-evaluate open status every minute
  const [nowTick, setNowTick] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNowTick(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const openStatus = useMemo(() => getCentreOpenStatus(nowTick), [nowTick]);

  // Persist user preferences & checklists in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LANG, JSON.stringify(lang));
      document.documentElement.lang = lang;
    } catch {
      // Ignore storage errors in private mode
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DOCS, JSON.stringify(checkedDocs));
    } catch {
      // Ignore storage errors
    }
  }, [checkedDocs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED, JSON.stringify(savedServiceIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedServiceIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_MOBILE, JSON.stringify(applicantMobile));
    } catch {
      // Ignore storage errors
    }
  }, [applicantMobile]);

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === selectedServiceId) ?? null,
    [selectedServiceId]
  );

  const waDocService = useMemo(
    () => SERVICES.find((s) => s.id === waDocServiceId) ?? null,
    [waDocServiceId]
  );

  const homeSearchResults = useMemo(() => {
    const q = homeSearchQuery.trim().toLowerCase();
    if (!q) return [];
    return SERVICES.filter(
      (service) =>
        service.title.gu.toLowerCase().includes(q) ||
        service.title.en.toLowerCase().includes(q) ||
        service.shortDesc.gu.toLowerCase().includes(q) ||
        service.shortDesc.en.toLowerCase().includes(q) ||
        service.keywords.some((kw) => kw.toLowerCase().includes(q))
    );
  }, [homeSearchQuery]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((service) => {
      const matchesCategory = category === 'all' || service.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        service.title.gu.toLowerCase().includes(q) ||
        service.title.en.toLowerCase().includes(q) ||
        service.shortDesc.gu.toLowerCase().includes(q) ||
        service.shortDesc.en.toLowerCase().includes(q) ||
        service.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [category, searchQuery]);

  const checklistServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const isSaved = savedServiceIds.includes(service.id);
      const hasChecked = service.documents.some((doc) => !!checkedDocs[doc.id]);
      return isSaved || hasChecked;
    });
  }, [savedServiceIds, checkedDocs]);

  const popularServices = useMemo(() => SERVICES.filter((s) => s.featured), []);

  const handleNavigate = (tab: TabKey) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCategory = (cat: ServiceCategory) => {
    setCategory(cat);
    setSearchQuery('');
    handleNavigate('services');
  };

  const handleToggleDoc = (docId: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docId]: !prev[docId],
    }));
  };

  const handleToggleSave = (serviceId: string) => {
    setSavedServiceIds((prev) =>
      prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]
    );
  };

  const handleClearChecklist = () => {
    setCheckedDocs({});
    setSavedServiceIds([]);
    setConfirmClear(false);
  };

  const handleShare = async () => {
    const shareData = {
      title: CENTRE_INFO.name[lang],
      text:
        lang === 'gu'
          ? 'કેર હેલ્પ સેન્ટર જૂનાગઢ — સરકારી દાખલા, યોજનાઓ અને WhatsApp ડોક્યુમેન્ટ યાદી એપ.'
          : 'Care Help Centre Junagadh — digital services, schemes, and WhatsApp document lists.',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setShareFeedback(true);
        window.setTimeout(() => setShareFeedback(false), 2000);
      }
    } catch {
      // User dismissed share sheet
    }
  };

  const handleCopyCsc = async () => {
    try {
      await navigator.clipboard.writeText(CENTRE_INFO.cscId);
      setCopiedCsc(true);
      window.setTimeout(() => setCopiedCsc(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const generalWhatsappUrl = buildWhatsAppUrl(
    lang === 'gu'
      ? 'નમસ્તે, મને કેર હેલ્પ સેન્ટર જૂનાગઢની ડિજિટલ સેવાઓ વિશે માહિતી જોઈએ છે.'
      : 'Hello, I would like information about digital services at Care Help Centre Junagadh.'
  );

  const selectedInquiryService =
    SERVICES.find((s) => s.id === inquiryServiceId) ?? SERVICES[0];
  const inquiryWhatsappUrl = buildWhatsAppUrl(
    lang === 'gu'
      ? `નમસ્તે, મારું નામ ${inquiryName.trim() || 'નાગરિક'} છે.\nસેવા: *${selectedInquiryService.title.gu}*${inquiryNote.trim() ? `\nનોંધ: ${inquiryNote.trim()}` : ''}`
      : `Hello, my name is ${inquiryName.trim() || 'a citizen'}.\nService: *${selectedInquiryService.title.en}*${inquiryNote.trim() ? `\nNote: ${inquiryNote.trim()}` : ''}`
  );

  const renderCategoryIcon = (cat: ServiceItem['category']) => {
    const theme = CATEGORY_THEME[cat];
    switch (cat) {
      case 'certificates':
        return <FileText className={`h-5 w-5 ${theme.icon}`} aria-hidden="true" />;
      case 'labor':
        return <HardHat className={`h-5 w-5 ${theme.icon}`} aria-hidden="true" />;
      case 'welfare':
        return <HeartHandshake className={`h-5 w-5 ${theme.icon}`} aria-hidden="true" />;
      case 'identity':
        return <IdCard className={`h-5 w-5 ${theme.icon}`} aria-hidden="true" />;
    }
  };

  const navItems: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { key: 'home', label: UI_STRINGS.nav.home[lang], icon: Home },
    { key: 'services', label: UI_STRINGS.nav.services[lang], icon: LayoutGrid },
    { key: 'checklist', label: UI_STRINGS.nav.checklist[lang], icon: ClipboardCheck },
    { key: 'centre', label: UI_STRINGS.nav.centre[lang], icon: MapPin },
  ];

  const categories: ServiceCategory[] = ['all', 'certificates', 'labor', 'welfare', 'identity'];

  return (
    <div className="min-h-screen bg-[#F4F7F8] text-[#0F2326] flex flex-col">
      {/* Sticky Top App Bar — Strict 3-zone contract on desktop, compact 56px colorful bar on mobile */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#DCE5E7] pt-safe">
        <div className="mx-auto flex h-14 md:h-16 max-w-6xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('home')}
            className="text-left text-base sm:text-lg font-bold tracking-tight text-[#0A6660] whitespace-nowrap shrink-0 cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {CENTRE_INFO.brandShort}
          </button>

          {/* Zone 2: Desktop concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium"
            aria-label="Primary"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleNavigate(item.key)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#0A6660] font-semibold'
                      : 'text-[#465E61] hover:text-[#0F2326]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-[19px] h-0.5 bg-[#0A6660]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex md:hidden items-center rounded-lg bg-[#ECF2F3] p-0.5">
              <button
                type="button"
                onClick={() => setLang('gu')}
                className={`min-h-[32px] px-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'gu'
                    ? 'bg-[#0A6660] text-white'
                    : 'text-[#465E61] hover:text-[#0F2326]'
                }`}
              >
                ગુજ
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`min-h-[32px] px-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#0A6660] text-white'
                    : 'text-[#465E61] hover:text-[#0F2326]'
                }`}
              >
                EN
              </button>
            </div>
            <PWAInstallButton lang={lang} variant="header" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-3.5 sm:px-6 pt-4 pb-24 md:pt-7 md:pb-16">
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <div className="space-y-6 md:space-y-10">
            {/* Instant Service Search -> Direct Applicant WhatsApp Card (Hero Mobile Priority) */}
            <section className="rounded-3xl bg-gradient-to-br from-[#0A6660] via-[#0B746C] to-[#0E8A4F] p-5 sm:p-7 text-white shadow-lg shadow-[#0A6660]/15">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-white/90">
                  <span>
                    {openStatus.isOpenNow
                      ? UI_STRINGS.openStatus.open[lang]
                      : UI_STRINGS.openStatus.closed[lang]}
                  </span>
                  {openStatus.today && (
                    <>
                      <span className="mx-1.5 opacity-60" aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {openStatus.today.day[lang]} {openStatus.today.hours[lang]}
                      </span>
                    </>
                  )}
                </p>

                <div className="hidden md:flex items-center rounded-lg bg-white/15 p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setLang('gu')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'gu'
                        ? 'bg-white text-[#0A6660]'
                        : 'text-white/90 hover:text-white'
                    }`}
                  >
                    ગુજરાતી
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      lang === 'en'
                        ? 'bg-white text-[#0A6660]'
                        : 'text-white/90 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <h1 className="mt-2.5 text-[clamp(1.4rem,3vw,2.2rem)] font-bold leading-snug tracking-tight text-white">
                {lang === 'gu'
                  ? 'સેવા શોધો અને WhatsApp પર ડોક્યુમેન્ટ યાદી મેળવો'
                  : 'Search a Service & Get Document List on WhatsApp'}
              </h1>
              <p className="mt-1.5 text-sm text-white/85 max-w-[62ch]">
                {lang === 'gu'
                  ? 'નીચે સેવાનું નામ લખીને લિંક દબાવતાં જ જરૂરી ડોક્યુમેન્ટ્સની યાદી સીધી અરજદારના WhatsApp માં મળશે.'
                  : 'Type any service below and tap its link to send the service name and required documents directly to the applicant’s WhatsApp.'}
              </p>

              {/* Search + optional saved mobile */}
              <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-2.5">
                <div className="relative md:col-span-8">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#0A6660]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={homeSearchQuery}
                    onChange={(e) => setHomeSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'gu'
                        ? 'સેવાનું નામ લખો (દા.ત. આવક, જાતિ, ઈ-શ્રમ, દીકરી)...'
                        : 'Type service name (e.g. Income, Caste, e-Shram)...'
                    }
                    className="min-h-[50px] w-full rounded-2xl bg-white pl-10 pr-10 text-sm sm:text-[15px] font-medium text-[#0F2326] placeholder:text-[#465E61]/75 shadow-sm focus:outline-none focus:ring-2 focus:ring-[#FDE68A]"
                  />
                  {homeSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setHomeSearchQuery('')}
                      aria-label={UI_STRINGS.actions.close[lang]}
                      className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-xl text-[#465E61] hover:bg-[#ECF2F3] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center rounded-2xl bg-white/95 shadow-sm overflow-hidden md:col-span-4 focus-within:ring-2 focus-within:ring-[#FDE68A]">
                  <span className="pl-3.5 pr-2 text-xs font-bold text-[#0A6660] tabular-nums shrink-0">
                    +91
                  </span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={12}
                    value={applicantMobile}
                    onChange={(e) => setApplicantMobile(normalizeIndianMobile(e.target.value))}
                    placeholder={lang === 'gu' ? 'અરજદાર મોબાઈલ નં.' : 'Applicant mobile'}
                    aria-label={lang === 'gu' ? 'અરજદારનો WhatsApp મોબાઈલ નંબર' : 'Applicant WhatsApp mobile number'}
                    className="min-h-[50px] w-full pr-3 text-sm font-semibold text-[#0F2326] placeholder:text-[#465E61]/70 bg-transparent focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              {/* Instant Search Results Links */}
              {homeSearchQuery.trim() ? (
                <div className="mt-3 rounded-2xl bg-white text-[#0F2326] shadow-md overflow-hidden divide-y divide-[#DCE5E7]">
                  {homeSearchResults.length === 0 ? (
                    <div className="px-4 py-5 text-center text-sm text-[#465E61]">
                      {UI_STRINGS.sections.noResults[lang]}
                    </div>
                  ) : (
                    homeSearchResults.map((service) => {
                      const theme = CATEGORY_THEME[service.category];
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => setWaDocServiceId(service.id)}
                          className="flex min-h-[60px] w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#F4F7F8] cursor-pointer"
                        >
                          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${theme.bg}`}>
                            {renderCategoryIcon(service.category)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-bold text-[#0F2326] truncate">
                              {service.title[lang]}
                            </p>
                            <p className="text-xs text-[#465E61] tabular-nums">
                              {service.documents.length}{' '}
                              {lang === 'gu' ? 'જરૂરી ડોક્યુમેન્ટ્સ · WhatsApp માં મેળવો' : 'documents · Send on WhatsApp'}
                            </p>
                          </div>
                          <span className="inline-flex h-9 items-center gap-1 rounded-xl bg-[#0E8A4F] px-3 text-xs font-bold text-white shrink-0">
                            <Send className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>WhatsApp</span>
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              ) : (
                <div className="mt-3.5 flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                  <span className="text-xs text-white/80 whitespace-nowrap shrink-0">
                    {lang === 'gu' ? 'ઝડપી:' : 'Quick:'}
                  </span>
                  {popularServices.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setWaDocServiceId(service.id)}
                      className="min-h-[36px] rounded-xl bg-white/15 border border-white/25 px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/25 cursor-pointer"
                    >
                      {service.title[lang]}
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Colorful Quick Actions Row */}
            <section aria-label={UI_STRINGS.sections.quickActions[lang]}>
              <div className="grid grid-cols-4 gap-2 sm:gap-4">
                <a
                  href={`tel:${CENTRE_INFO.phoneRaw}`}
                  className="flex min-h-[78px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] p-2.5 text-center transition-colors hover:bg-[#DBEAFE] active:scale-[0.98]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                    <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-bold text-[#1E3A8A] leading-tight">
                    {UI_STRINGS.actions.call[lang]}
                  </span>
                </a>
                <a
                  href={generalWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[78px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] p-2.5 text-center transition-colors hover:bg-[#D1FAE5] active:scale-[0.98]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0E8A4F] text-white">
                    <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-bold text-[#065F46] leading-tight">
                    {UI_STRINGS.actions.whatsapp[lang]}
                  </span>
                </a>
                <a
                  href={CENTRE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[78px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-2.5 text-center transition-colors hover:bg-[#FEF3C7] active:scale-[0.98]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D97706] text-white">
                    <Navigation className="h-4.5 w-4.5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] sm:text-xs font-bold text-[#92400E] leading-tight">
                    {UI_STRINGS.actions.directions[lang]}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  className="flex min-h-[78px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-[#FDF2F8] border border-[#FBCFE8] p-2.5 text-center transition-colors hover:bg-[#FCE7F3] active:scale-[0.98] cursor-pointer"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#BE185D] text-white">
                    {shareFeedback ? (
                      <Check className="h-4.5 w-4.5" aria-hidden="true" />
                    ) : (
                      <Share2 className="h-4.5 w-4.5" aria-hidden="true" />
                    )}
                  </div>
                  <span className="text-[11px] sm:text-xs font-bold text-[#831843] leading-tight">
                    {shareFeedback ? UI_STRINGS.actions.copied[lang] : UI_STRINGS.actions.share[lang]}
                  </span>
                </button>
              </div>
            </section>

            {/* Popular Services Direct WhatsApp List */}
            <section>
              <div className="flex items-end justify-between gap-4 mb-3.5">
                <h2 className="text-lg sm:text-2xl font-bold text-[#0F2326]">
                  {UI_STRINGS.sections.popularServices[lang]}
                </h2>
                <button
                  type="button"
                  onClick={() => handleOpenCategory('all')}
                  className="text-xs sm:text-sm font-bold text-[#0A6660] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {UI_STRINGS.actions.viewAll[lang]}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {popularServices.map((service) => {
                  const theme = CATEGORY_THEME[service.category];
                  return (
                    <div
                      key={service.id}
                      className={`flex flex-col justify-between gap-3 rounded-2xl bg-white border ${theme.border} p-4 shadow-xs`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedServiceId(service.id)}
                        className="flex items-start gap-3 text-left cursor-pointer"
                      >
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.bg}`}>
                          {renderCategoryIcon(service.category)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[15px] font-bold text-[#0F2326] leading-snug">
                            {service.title[lang]}
                          </h3>
                          <p className="text-xs text-[#465E61] mt-1 leading-relaxed">
                            {service.shortDesc[lang]}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#DCE5E7]">
                        <span className="text-xs font-medium text-[#465E61] tabular-nums">
                          {service.documents.length}{' '}
                          {lang === 'gu' ? 'ડોક્યુમેન્ટ્સ' : 'documents'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setWaDocServiceId(service.id)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl bg-[#0E8A4F] px-3 text-xs font-bold text-white transition-colors hover:bg-[#0A6D3E] cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{lang === 'gu' ? 'WhatsApp લિસ્ટ' : 'Send List'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Featured Categories (2 visual editorial cards) */}
            <section>
              <h2 className="text-lg sm:text-2xl font-bold text-[#0F2326] mb-3.5">
                {UI_STRINGS.sections.featuredAreas[lang]}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <button
                  type="button"
                  onClick={() => handleOpenCategory('certificates')}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#BFDBFE] text-left transition-colors hover:border-[#2563EB] cursor-pointer"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#EFF6FF]">
                    <AppImage
                      src={CERTIFICATES_IMAGE}
                      alt={CATEGORY_LABELS.certificates[lang]}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={CATEGORY_LABELS.certificates[lang]}
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-gradient-to-r from-[#EFF6FF] to-white">
                    <div>
                      <p className="text-xs font-semibold text-[#1E40AF]">
                        {lang === 'gu' ? 'ડિજિટલ ગુજરાત પોર્ટલ · 4 સેવાઓ' : 'Digital Gujarat Portal · 4 services'}
                      </p>
                      <h3 className="mt-1 text-base sm:text-lg font-bold text-[#0F2326]">
                        {lang === 'gu' ? 'સરકારી દાખલાઓ અને પ્રમાણપત્રો' : 'Government Certificates'}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#465E61]">
                        {lang === 'gu'
                          ? 'આવક, જાતિ, રહેઠાણ અને EWS દાખલાઓ.'
                          : 'Income, Caste, Domicile, and EWS certificates.'}
                      </p>
                    </div>
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenCategory('welfare')}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#FECDD3] text-left transition-colors hover:border-[#DB2777] cursor-pointer"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#FFF1F2]">
                    <AppImage
                      src={WELFARE_IMAGE}
                      alt={CATEGORY_LABELS.welfare[lang]}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      fallbackTitle={CATEGORY_LABELS.welfare[lang]}
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-gradient-to-r from-[#FFF1F2] to-white">
                    <div>
                      <p className="text-xs font-semibold text-[#9F1239]">
                        {lang === 'gu' ? 'કલ્યાણકારી સહાય · 2 મુખ્ય યોજનાઓ' : 'Citizen Welfare · 2 key schemes'}
                      </p>
                      <h3 className="mt-1 text-base sm:text-lg font-bold text-[#0F2326]">
                        {lang === 'gu' ? 'કુટુંબ અને દીકરી કલ્યાણ યોજનાઓ' : 'Family & Daughter Welfare'}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#465E61]">
                        {lang === 'gu'
                          ? 'વહાલી દીકરી અને કુંવરબાઈનું મામેરું સહાય.'
                          : 'Vahali Dikari and Kuvarbai nu Mameru assistance.'}
                      </p>
                    </div>
                    <ChevronRight className="h-5 w-5 shrink-0 text-[#BE185D]" aria-hidden="true" />
                  </div>
                </button>
              </div>
            </section>

            {/* Compact Centre Welcome Photo Banner */}
            <section className="overflow-hidden rounded-2xl border border-[#DCE5E7] bg-white grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="relative h-48 md:h-auto md:col-span-5 bg-[#ECF2F3]">
                <AppImage
                  src={HERO_IMAGE}
                  alt={CENTRE_INFO.name[lang]}
                  className="h-full w-full object-cover"
                  fallbackTitle={CENTRE_INFO.name[lang]}
                />
              </div>
              <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-center gap-3">
                <p className="text-xs font-semibold text-[#0A6660] tabular-nums">
                  {UI_STRINGS.hero.kicker[lang]}
                </p>
                <h2 className="text-xl font-bold text-[#0F2326]">
                  {CENTRE_INFO.name[lang]}
                </h2>
                <p className="text-sm text-[#465E61] leading-relaxed">
                  {CENTRE_INFO.address[lang]}
                </p>
                <div className="pt-1 flex flex-wrap gap-2.5">
                  <a
                    href={CENTRE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#0A6660] px-4 text-xs font-bold text-white hover:bg-[#074C47] transition-colors"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{UI_STRINGS.actions.directions[lang]}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleNavigate('centre')}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#ECF2F3] px-4 text-xs font-bold text-[#0F2326] hover:bg-[#DCE5E7] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'gu' ? 'સમય અને સંપર્ક' : 'Hours & Contact'}</span>
                    <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === 'services' && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2326]">
                {UI_STRINGS.nav.services[lang]}
              </h1>
              <p className="mt-1 text-sm text-[#465E61]">
                {lang === 'gu'
                  ? 'સેવા પર ક્લિક કરીને દસ્તાવેજો ચેક કરો અથવા સીધા WhatsApp પર યાદી મેળવો.'
                  : 'Tap any service to check documents or send the required list directly to WhatsApp.'}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#0A6660]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={UI_STRINGS.sections.searchPlaceholder[lang]}
                className="min-h-[48px] w-full rounded-2xl bg-white border border-[#DCE5E7] pl-10 pr-10 text-sm text-[#0F2326] placeholder:text-[#465E61]/75 focus:border-[#0A6660] focus:outline-none focus:ring-2 focus:ring-[#0A6660]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={UI_STRINGS.actions.close[lang]}
                  className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-[#465E61] hover:bg-[#ECF2F3] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Interactive Category Filter Bar */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
              {categories.map((cat) => {
                const active = category === cat;
                const activeClass =
                  cat === 'all'
                    ? 'bg-[#0A6660] text-white border-transparent'
                    : `${CATEGORY_THEME[cat].softBar} text-white border-transparent`;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`min-h-[40px] rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? activeClass
                        : 'bg-white border-[#DCE5E7] text-[#465E61] hover:bg-[#ECF2F3] hover:text-[#0F2326]'
                    }`}
                  >
                    {CATEGORY_LABELS[cat][lang]}
                  </button>
                );
              })}
            </div>

            {/* Service Cards */}
            {filteredServices.length === 0 ? (
              <div className="rounded-2xl bg-white border border-[#DCE5E7] px-6 py-12 text-center">
                <p className="text-sm font-medium text-[#465E61]">
                  {UI_STRINGS.sections.noResults[lang]}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {filteredServices.map((service) => {
                  const theme = CATEGORY_THEME[service.category];
                  const readyCount = service.documents.filter((d) => checkedDocs[d.id]).length;
                  const totalCount = service.documents.length;
                  return (
                    <div
                      key={service.id}
                      className={`flex flex-col justify-between gap-3 rounded-2xl bg-white border ${theme.border} p-4 sm:p-5`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedServiceId(service.id)}
                        className="flex items-start gap-3.5 text-left cursor-pointer"
                      >
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.bg} mt-0.5`}>
                          {renderCategoryIcon(service.category)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <h2 className="text-[15px] font-bold text-[#0F2326] leading-snug">
                              {service.title[lang]}
                            </h2>
                            <ChevronRight className="h-4.5 w-4.5 shrink-0 text-[#465E61] mt-0.5" aria-hidden="true" />
                          </div>
                          <p className="mt-1 text-xs sm:text-sm text-[#465E61] leading-relaxed">
                            {service.shortDesc[lang]}
                          </p>
                        </div>
                      </button>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#DCE5E7]">
                        <p className="text-xs text-[#465E61] tabular-nums truncate">
                          <span>{service.portal[lang]}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span className={readyCount > 0 ? `font-bold ${theme.accent}` : ''}>
                            {readyCount}/{totalCount} {lang === 'gu' ? 'તૈયાર' : 'ready'}
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => setWaDocServiceId(service.id)}
                          className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-xl bg-[#0E8A4F] px-3 text-xs font-bold text-white hover:bg-[#0A6D3E] transition-colors cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* CHECKLIST TAB */}
        {activeTab === 'checklist' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-[#0F2326]">
                    {UI_STRINGS.sections.checklistTitle[lang]}
                  </h1>
                  <p className="mt-1.5 text-sm sm:text-[15px] text-[#465E61]">
                    {UI_STRINGS.sections.checklistSubtitle[lang]}
                  </p>
                </div>

                {checklistServices.length > 0 && (
                  <div className="shrink-0">
                    {!confirmClear ? (
                      <button
                        type="button"
                        onClick={() => setConfirmClear(true)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#DCE5E7] bg-white px-3 py-2 text-xs font-semibold text-[#465E61] hover:bg-[#ECF2F3] hover:text-[#0F2326] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="hidden sm:inline">{UI_STRINGS.actions.reset[lang]}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleClearChecklist}
                          className="min-h-[40px] rounded-xl bg-[#9F2B2B] px-3 py-2 text-xs font-semibold text-white cursor-pointer"
                        >
                          {UI_STRINGS.actions.confirmReset[lang]}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmClear(false)}
                          className="min-h-[40px] rounded-xl bg-[#ECF2F3] px-3 py-2 text-xs font-semibold text-[#0F2326] cursor-pointer"
                        >
                          {UI_STRINGS.actions.cancel[lang]}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {checklistServices.length === 0 ? (
                <div className="rounded-2xl bg-white border border-[#DCE5E7] p-8 text-center space-y-4">
                  <ClipboardCheck className="mx-auto h-10 w-10 text-[#0A6660]/70" aria-hidden="true" />
                  <p className="text-sm text-[#465E61] max-w-md mx-auto leading-relaxed">
                    {UI_STRINGS.sections.checklistEmpty[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleNavigate('services')}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0A6660] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#074C47] cursor-pointer"
                  >
                    {UI_STRINGS.sections.browseServices[lang]}
                  </button>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {checklistServices.map((service) => {
                    const theme = CATEGORY_THEME[service.category];
                    const readyCount = service.documents.filter((d) => checkedDocs[d.id]).length;
                    const totalCount = service.documents.length;
                    const pct = totalCount > 0 ? Math.round((readyCount / totalCount) * 100) : 0;

                    return (
                      <div
                        key={service.id}
                        className={`rounded-2xl bg-white border ${theme.border} p-5 space-y-4`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedServiceId(service.id)}
                          className="w-full text-left flex items-start justify-between gap-4 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <p className={`text-xs font-semibold ${theme.accent}`}>
                              {CATEGORY_LABELS[service.category][lang]}
                              <span className="mx-1.5" aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {readyCount}/{totalCount} {lang === 'gu' ? 'તૈયાર' : 'ready'}
                              </span>
                            </p>
                            <h2 className="mt-1 text-base font-bold text-[#0F2326]">
                              {service.title[lang]}
                            </h2>
                          </div>
                          <ChevronRight className="h-5 w-5 shrink-0 text-[#465E61]" aria-hidden="true" />
                        </button>

                        <div className="flex items-center gap-3">
                          <div className="h-2 flex-1 rounded-full bg-[#ECF2F3] overflow-hidden">
                            <div
                              className={`h-full rounded-full ${theme.softBar} transition-transform duration-200 origin-left`}
                              style={{ transform: `scaleX(${pct / 100})` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-[#465E61] tabular-nums w-9 text-right">
                            {pct}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick WhatsApp Inquiry Composer */}
            <aside className="lg:col-span-5">
              <div className="rounded-2xl bg-white border border-[#DCE5E7] p-5 sm:p-6 space-y-5">
                <div>
                  <h2 className="text-lg font-bold text-[#0F2326]">
                    {UI_STRINGS.sections.inquiryFormTitle[lang]}
                  </h2>
                  <p className="mt-1 text-sm text-[#465E61]">
                    {UI_STRINGS.sections.inquiryFormSubtitle[lang]}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label htmlFor="inq-name" className="block text-xs font-semibold text-[#0F2326] mb-1.5">
                      {UI_STRINGS.sections.nameLabel[lang]}
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      value={inquiryName}
                      onChange={(e) => setInquiryName(e.target.value)}
                      placeholder={UI_STRINGS.sections.namePlaceholder[lang]}
                      className="min-h-[44px] w-full rounded-xl bg-[#F4F7F8] border border-[#DCE5E7] px-3.5 text-sm text-[#0F2326] placeholder:text-[#465E61]/70 focus:border-[#0A6660] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="inq-service" className="block text-xs font-semibold text-[#0F2326] mb-1.5">
                      {UI_STRINGS.sections.serviceLabel[lang]}
                    </label>
                    <select
                      id="inq-service"
                      value={inquiryServiceId}
                      onChange={(e) => setInquiryServiceId(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl bg-[#F4F7F8] border border-[#DCE5E7] px-3.5 text-sm text-[#0F2326] focus:border-[#0A6660] focus:bg-white focus:outline-none"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.title[lang]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="inq-note" className="block text-xs font-semibold text-[#0F2326] mb-1.5">
                      {UI_STRINGS.sections.noteLabel[lang]}
                    </label>
                    <textarea
                      id="inq-note"
                      rows={3}
                      value={inquiryNote}
                      onChange={(e) => setInquiryNote(e.target.value)}
                      placeholder={UI_STRINGS.sections.notePlaceholder[lang]}
                      className="w-full rounded-xl bg-[#F4F7F8] border border-[#DCE5E7] px-3.5 py-2.5 text-sm text-[#0F2326] placeholder:text-[#465E61]/70 focus:border-[#0A6660] focus:bg-white focus:outline-none resize-none"
                    />
                  </div>

                  <a
                    href={inquiryWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#0E8A4F] px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0A6D3E] active:scale-[0.99]"
                  >
                    <MessageCircle className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
                    <span>{UI_STRINGS.actions.sendInquiry[lang]}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        )}

        {/* CENTRE TAB */}
        {activeTab === 'centre' && (
          <div className="space-y-6">
            {/* Colorful Identity Header */}
            <section className="rounded-2xl bg-gradient-to-br from-[#0A6660] to-[#0E8A4F] p-5 sm:p-6 text-white flex flex-col sm:flex-row sm:items-center gap-5 shadow-md shadow-[#0A6660]/15">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-white/40 bg-white">
                <AppImage
                  src={APP_ICON_IMAGE}
                  alt={CENTRE_INFO.name[lang]}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-white/85">
                  {CENTRE_INFO.managedBy[lang]}
                </p>
                <h1 className="mt-0.5 text-xl sm:text-2xl font-bold text-white">
                  {CENTRE_INFO.name[lang]}
                </h1>
                <p className="mt-1 text-sm text-white/85">{CENTRE_INFO.subtitle[lang]}</p>
              </div>
              <button
                type="button"
                onClick={handleCopyCsc}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#0A6660] hover:bg-[#F4F7F8] transition-colors shrink-0 cursor-pointer"
              >
                <span className="tabular-nums">CSC ID: {CENTRE_INFO.cscId}</span>
                {copiedCsc ? (
                  <Check className="h-4 w-4 shrink-0 text-[#0E8A4F]" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
              </button>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Contact & Address */}
              <section className="lg:col-span-6 rounded-2xl bg-white border border-[#DCE5E7] p-5 sm:p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#0F2326]">
                  {UI_STRINGS.sections.contactTitle[lang]}
                </h2>

                <ul className="divide-y divide-[#DCE5E7] text-sm">
                  <li className="flex items-start gap-3.5 py-3.5">
                    <MapPin className="h-4.5 w-4.5 text-[#D97706] mt-0.5 shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[#0F2326] leading-relaxed">{CENTRE_INFO.address[lang]}</p>
                      <a
                        href={CENTRE_INFO.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#0A6660] hover:underline"
                      >
                        <span>{UI_STRINGS.actions.directions[lang]}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </li>
                  <li className="flex items-center gap-3.5 py-3.5">
                    <Phone className="h-4.5 w-4.5 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${CENTRE_INFO.phoneRaw}`}
                      className="font-semibold text-[#0F2326] hover:text-[#0A6660] tabular-nums"
                    >
                      {CENTRE_INFO.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-3.5 py-3.5">
                    <Mail className="h-4.5 w-4.5 text-[#BE185D] shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${CENTRE_INFO.email}`}
                      className="font-semibold text-[#0F2326] hover:text-[#0A6660] truncate"
                    >
                      {CENTRE_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-center gap-3.5 py-3.5">
                    <ExternalLink className="h-4.5 w-4.5 text-[#0A6660] shrink-0" aria-hidden="true" />
                    <a
                      href={CENTRE_INFO.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#0A6660] hover:underline truncate"
                    >
                      www.carejunagadh.in
                    </a>
                  </li>
                </ul>
              </section>

              {/* Opening Hours */}
              <section className="lg:col-span-6 rounded-2xl bg-white border border-[#DCE5E7] p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-bold text-[#0F2326]">
                    {UI_STRINGS.sections.hoursTitle[lang]}
                  </h2>
                  <span
                    className={`text-xs font-bold ${
                      openStatus.isOpenNow ? 'text-[#0E8A4F]' : 'text-[#465E61]'
                    }`}
                  >
                    {openStatus.isOpenNow
                      ? UI_STRINGS.openStatus.open[lang]
                      : UI_STRINGS.openStatus.closed[lang]}
                  </span>
                </div>

                <ul className="divide-y divide-[#DCE5E7] text-sm">
                  {OPENING_HOURS.map((row) => {
                    const isToday = row.dayIndex === openStatus.dayIndex;
                    return (
                      <li
                        key={row.dayIndex}
                        className={`flex items-center justify-between py-2.5 px-2.5 -mx-2.5 rounded-xl ${
                          isToday ? 'bg-[#E3F4F1] font-bold text-[#0A6660]' : 'text-[#0F2326]'
                        }`}
                      >
                        <span>
                          {row.day[lang]}
                          {isToday && (
                            <span className="ml-1.5 text-xs font-medium">
                              ({lang === 'gu' ? 'આજે' : 'Today'})
                            </span>
                          )}
                        </span>
                        <span className="tabular-nums text-xs sm:text-sm">
                          {row.hours[lang]}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            </div>

            {/* Install App & Language Settings */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white border border-[#DCE5E7] p-5 sm:p-6 space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-[#0F2326]">
                    {UI_STRINGS.sections.installSectionTitle[lang]}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#465E61] leading-relaxed">
                    {UI_STRINGS.sections.installSectionDesc[lang]}
                  </p>
                </div>
                <PWAInstallButton lang={lang} variant="card" />
              </div>

              <div className="rounded-2xl bg-white border border-[#DCE5E7] p-5 sm:p-6 flex flex-col justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-[#0F2326]">
                    {lang === 'gu' ? 'ભાષા પસંદ કરો' : 'App Language'}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#465E61]">
                    {lang === 'gu'
                      ? 'આખી એપ ગુજરાતી અથવા અંગ્રેજી ભાષામાં વાપરો.'
                      : 'Switch the entire app between Gujarati and English.'}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#ECF2F3]">
                  <button
                    type="button"
                    onClick={() => setLang('gu')}
                    className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      lang === 'gu'
                        ? 'bg-[#0A6660] text-white shadow-xs'
                        : 'text-[#465E61] hover:text-[#0F2326]'
                    }`}
                  >
                    ગુજરાતી
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                      lang === 'en'
                        ? 'bg-[#0A6660] text-white shadow-xs'
                        : 'text-[#465E61] hover:text-[#0F2326]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Desktop Footer */}
      <footer className="hidden md:block border-t border-[#DCE5E7] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 text-xs text-[#465E61]">
          <p>
            © {new Date().getFullYear()} {CENTRE_INFO.name.en} · {CENTRE_INFO.managedBy.en}
          </p>
          <p className="tabular-nums">
            CSC ID: {CENTRE_INFO.cscId} · www.carejunagadh.in
          </p>
        </div>
      </footer>

      {/* Mobile Fixed Bottom Tab Bar (Thumb Zone) */}
      <nav
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#DCE5E7] pb-safe"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-4 h-[60px]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => handleNavigate(item.key)}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  isActive ? 'text-[#0A6660]' : 'text-[#465E61] hover:text-[#0F2326]'
                }`}
              >
                <span
                  className={`flex h-7 w-12 items-center justify-center rounded-xl transition-colors ${
                    isActive ? 'bg-[#E3F4F1]' : ''
                  }`}
                >
                  <Icon className={`h-[20px] w-[20px] ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
                </span>
                <span className={`text-[11px] leading-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Instant WhatsApp Document List Sheet (triggered directly from Home search links or Service cards) */}
      <WhatsAppDocModal
        service={waDocService}
        lang={lang}
        applicantMobile={applicantMobile}
        onApplicantMobileChange={setApplicantMobile}
        onClose={() => setWaDocServiceId(null)}
        onOpenChecklist={(serviceId) => setSelectedServiceId(serviceId)}
      />

      {/* Interactive Service Detail Bottom Sheet */}
      <ServiceSheet
        service={selectedService}
        lang={lang}
        checkedDocs={checkedDocs}
        isSaved={selectedService ? savedServiceIds.includes(selectedService.id) : false}
        onClose={() => setSelectedServiceId(null)}
        onToggleDoc={handleToggleDoc}
        onToggleSave={handleToggleSave}
        onSendToApplicant={(serviceId) => setWaDocServiceId(serviceId)}
      />

      {/* Offline Status Toast */}
      <OfflineIndicator lang={lang} />
    </div>
  );
}
