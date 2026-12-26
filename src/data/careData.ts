export type Language = 'gu' | 'en';

export type ServiceCategory =
  | 'all'
  | 'certificates'
  | 'labor'
  | 'welfare'
  | 'identity';

export interface BilingualText {
  gu: string;
  en: string;
}

export interface DocumentItem {
  id: string;
  label: BilingualText;
}

export interface ServiceItem {
  id: string;
  category: Exclude<ServiceCategory, 'all'>;
  title: BilingualText;
  shortDesc: BilingualText;
  description: BilingualText;
  portal: BilingualText;
  eligibility: BilingualText;
  estimatedTime: BilingualText;
  keywords: string[];
  featured?: boolean;
  documents: DocumentItem[];
}

export interface OpeningHour {
  dayIndex: number; // 0 = Sun ... 6 = Sat
  day: BilingualText;
  hours: BilingualText;
  isOpen: boolean;
  openMinutes?: number;
  closeMinutes?: number;
}

export const HERO_IMAGE = '/src/assets/images/hero_care_centre_1797618855222.jpg';
export const CERTIFICATES_IMAGE = '/src/assets/images/service_certificates_1797618857413.jpg';
export const WELFARE_IMAGE = '/src/assets/images/service_family_welfare_1797618858209.jpg';
export const APP_ICON_IMAGE = '/src/assets/images/app_icon_care_1797618858196.jpg';

export const CENTRE_INFO = {
  brandShort: 'Care Junagadh',
  name: {
    gu: 'કેર હેલ્પ સેન્ટર જૂનાગઢ',
    en: 'Care Help Centre Junagadh',
  },
  managedBy: {
    gu: 'કેર ફાઉન્ડેશન જૂનાગઢ',
    en: 'Care Foundation Junagadh',
  },
  subtitle: {
    gu: 'અધિકૃત કોમન સર્વિસ સેન્ટર (CSC) · ડિજિટલ સેવા કેન્દ્ર',
    en: 'Authorized Common Service Centre (CSC) · Digital Seva Hub',
  },
  cscId: '314166550017',
  phoneRaw: '+918511118796',
  phoneDisplay: '+91 85111 18796',
  whatsappNumber: '918511118796',
  email: 'info@carejunagadh.in',
  websiteUrl: 'https://www.carejunagadh.in',
  address: {
    gu: 'ગ્રાઉન્ડ ફ્લોર, શ્રીજી ટાવર, જૂના જૂનાગઢ બસ સ્ટેન્ડ રોડ પાસે, જૂનાગઢ, ગુજરાત',
    en: 'Ground Floor, Shreeji Tower, Near Old Junagadh Bus Stand Road, Junagadh, Gujarat',
  },
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Shreeji+Tower+Old+Bus+Stand+Road+Junagadh+Gujarat',
};

export const OPENING_HOURS: OpeningHour[] = [
  {
    dayIndex: 1,
    day: { gu: 'સોમવાર', en: 'Monday' },
    hours: { gu: '10:30 AM – 1:00 PM', en: '10:30 AM – 1:00 PM' },
    isOpen: true,
    openMinutes: 10 * 60 + 30,
    closeMinutes: 13 * 60,
  },
  {
    dayIndex: 2,
    day: { gu: 'મંગળવાર', en: 'Tuesday' },
    hours: { gu: '10:30 AM – 8:00 PM', en: '10:30 AM – 8:00 PM' },
    isOpen: true,
    openMinutes: 10 * 60 + 30,
    closeMinutes: 20 * 60,
  },
  {
    dayIndex: 3,
    day: { gu: 'બુધવાર', en: 'Wednesday' },
    hours: { gu: '10:30 AM – 8:00 PM', en: '10:30 AM – 8:00 PM' },
    isOpen: true,
    openMinutes: 10 * 60 + 30,
    closeMinutes: 20 * 60,
  },
  {
    dayIndex: 4,
    day: { gu: 'ગુરુવાર', en: 'Thursday' },
    hours: { gu: '10:30 AM – 8:00 PM', en: '10:30 AM – 8:00 PM' },
    isOpen: true,
    openMinutes: 10 * 60 + 30,
    closeMinutes: 20 * 60,
  },
  {
    dayIndex: 5,
    day: { gu: 'શુક્રવાર', en: 'Friday' },
    hours: { gu: '10:30 AM – 12:00 PM', en: '10:30 AM – 12:00 PM' },
    isOpen: true,
    openMinutes: 10 * 60 + 30,
    closeMinutes: 12 * 60,
  },
  {
    dayIndex: 6,
    day: { gu: 'શનિવાર', en: 'Saturday' },
    hours: { gu: '10:30 AM – 8:00 PM', en: '10:30 AM – 8:00 PM' },
    isOpen: true,
    openMinutes: 10 * 60 + 30,
    closeMinutes: 20 * 60,
  },
  {
    dayIndex: 0,
    day: { gu: 'રવિવાર', en: 'Sunday' },
    hours: { gu: 'બંધ', en: 'Closed' },
    isOpen: false,
  },
];

export const CATEGORY_LABELS: Record<ServiceCategory, BilingualText> = {
  all: { gu: 'બધી સેવાઓ', en: 'All' },
  certificates: { gu: 'દાખલાઓ', en: 'Certificates' },
  labor: { gu: 'શ્રમિક કાર્ડ', en: 'Worker Cards' },
  welfare: { gu: 'યોજનાઓ', en: 'Schemes' },
  identity: { gu: 'ઓળખ અને પોર્ટલ', en: 'ID & Portal' },
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'income-certificate',
    category: 'certificates',
    featured: true,
    title: {
      gu: 'આવકનો દાખલો',
      en: 'Income Certificate',
    },
    shortDesc: {
      gu: 'શિક્ષણ, શિષ્યવૃત્તિ અને સરકારી યોજનાઓ માટે આવક પ્રમાણપત્ર.',
      en: 'Official income proof for education, scholarships, and welfare schemes.',
    },
    description: {
      gu: 'ડિજિટલ ગુજરાત પોર્ટલ દ્વારા મામલતદાર અથવા ટી.ડી.ઓ. કચેરીનો સત્તાવાર આવકનો દાખલો મેળવવા માટે ઓનલાઇન અરજી અને માર્ગદર્શન.',
      en: 'Online application and complete document guidance via the Digital Gujarat Portal for official Income Certificates.',
    },
    portal: { gu: 'ડિજિટલ ગુજરાત પોર્ટલ', en: 'Digital Gujarat Portal' },
    eligibility: {
      gu: 'ગુજરાતના રહેવાસી તમામ કુટુંબો',
      en: 'All eligible families residing in Gujarat',
    },
    estimatedTime: { gu: '3–7 કામકાજના દિવસો', en: '3–7 working days' },
    keywords: ['income', 'aavak', 'dakhlo', 'certificate', 'digital gujarat', 'આવક'],
    documents: [
      { id: 'inc-aadhaar', label: { gu: 'અરજદારનું આધાર કાર્ડ', en: "Applicant's Aadhaar Card" } },
      { id: 'inc-ration', label: { gu: 'રેશન કાર્ડની નકલ', en: 'Copy of Ration Card' } },
      { id: 'inc-bill', label: { gu: 'તાજેતરનું લાઈટ બિલ / રહેઠાણનો પુરાવો', en: 'Latest Electricity Bill / Address Proof' } },
      { id: 'inc-salary', label: { gu: 'આવકનો પુરાવો / પગાર સ્લિપ / તલાટી દાખલો', en: 'Income proof / Salary slip / Talati verification' } },
      { id: 'inc-photo', label: { gu: 'પાસપોર્ટ સાઈઝનો ફોટો', en: 'Passport-size photograph' } },
    ],
  },
  {
    id: 'caste-certificate',
    category: 'certificates',
    featured: true,
    title: {
      gu: 'જાતિનો દાખલો',
      en: 'Caste Certificate',
    },
    shortDesc: {
      gu: 'SC / ST / SEBC (OBC) વર્ગ માટે અધિકૃત જાતિ પ્રમાણપત્ર.',
      en: 'Official caste certificate application for SC, ST, and SEBC (OBC) citizens.',
    },
    description: {
      gu: 'સરકારી નોકરી, ઉચ્ચ શિક્ષણ અને યોજનાઓ માટે જરૂરી જાતિનો દાખલો ડિજિટલ ગુજરાત પોર્ટલ દ્વારા સરળતાથી તૈયાર કરાવો.',
      en: 'Guided online filing through Digital Gujarat for education admissions, recruitment, and eligible state schemes.',
    },
    portal: { gu: 'ડિજિટલ ગુજરાત પોર્ટલ', en: 'Digital Gujarat Portal' },
    eligibility: {
      gu: 'SC / ST / SEBC વર્ગના ગુજરાતના નાગરિકો',
      en: 'Eligible SC, ST, and SEBC residents of Gujarat',
    },
    estimatedTime: { gu: '5–10 કામકાજના દિવસો', en: '5–10 working days' },
    keywords: ['caste', 'jati', 'obc', 'sebc', 'sc', 'st', 'dakhlo', 'જાતિ'],
    documents: [
      { id: 'cst-aadhaar', label: { gu: 'અરજદારનું આધાર કાર્ડ', en: "Applicant's Aadhaar Card" } },
      { id: 'cst-lc', label: { gu: 'શાળા છોડ્યાનું પ્રમાણપત્ર (L.C.)', en: 'School Leaving Certificate (L.C.)' } },
      { id: 'cst-father-lc', label: { gu: 'પિતા અથવા દાદાનો શાળા/જાતિનો પુરાવો', en: "Father's or grandfather's school/caste proof" } },
      { id: 'cst-ration', label: { gu: 'રેશન કાર્ડની નકલ', en: 'Copy of Ration Card' } },
      { id: 'cst-photo', label: { gu: 'પાસપોર્ટ સાઈઝનો ફોટો', en: 'Passport-size photograph' } },
    ],
  },
  {
    id: 'domicile-certificate',
    category: 'certificates',
    title: {
      gu: 'રહેઠાણનો દાખલો (ડોમિસાઇલ)',
      en: 'Domicile / Residence Certificate',
    },
    shortDesc: {
      gu: 'ગુજરાતના કાયમી રહેઠાણની ખાતરી માટે ઓનલાઇન પ્રમાણપત્ર.',
      en: 'Proof of permanent residence in Gujarat for admissions and official filings.',
    },
    description: {
      gu: 'ડિજિટલ ગુજરાત પોર્ટલ દ્વારા રહેઠાણના પુરાવા (ડોમિસાઇલ સર્ટિફિકેટ) માટે ચોક્કસ દસ્તાવેજ ચકાસણી અને ઓનલાઇન અરજી સહાય.',
      en: 'Verification and online submission support for Domicile Certificates on the Digital Gujarat Portal.',
    },
    portal: { gu: 'ડિજિટલ ગુજરાત પોર્ટલ', en: 'Digital Gujarat Portal' },
    eligibility: {
      gu: 'ગુજરાતમાં લાંબા સમયથી વસતા નાગરિકો',
      en: 'Long-term residents of Gujarat',
    },
    estimatedTime: { gu: '5–10 કામકાજના દિવસો', en: '5–10 working days' },
    keywords: ['domicile', 'residence', 'rethan', 'address', 'dakhlo', 'રહેઠાણ'],
    documents: [
      { id: 'dom-aadhaar', label: { gu: 'આધાર કાર્ડ', en: 'Aadhaar Card' } },
      { id: 'dom-lc', label: { gu: 'શાળા છોડ્યાનું પ્રમાણપત્ર / જન્મ તારીખનો પુરાવો', en: 'School Leaving Certificate / Birth Proof' } },
      { id: 'dom-bill', label: { gu: 'લાઈટ બિલ / રેશન કાર્ડ / વેરા પાવતી', en: 'Electricity Bill / Ration Card / Tax Receipt' } },
      { id: 'dom-stay', label: { gu: 'રહેઠાણના સમયગાળાનો પુરાવો (જરૂર મુજબ)', en: 'Proof of duration of stay (as applicable)' } },
      { id: 'dom-photo', label: { gu: 'પાસપોર્ટ સાઈઝનો ફોટો', en: 'Passport-size photograph' } },
    ],
  },
  {
    id: 'ews-certificate',
    category: 'certificates',
    title: {
      gu: 'EWS પ્રમાણપત્ર',
      en: 'EWS Certificate',
    },
    shortDesc: {
      gu: 'આર્થિક રીતે નબળા વર્ગ માટે અનામત પ્રમાણપત્ર અરજી.',
      en: 'Economically Weaker Section certificate filing and verification.',
    },
    description: {
      gu: 'શૈક્ષણિક પ્રવેશ અને સરકારી ભરતીમાં લાભ મેળવવા માટે EWS (બિનઅનામત) પ્રમાણપત્રની ઓનલાઇન પ્રક્રિયા અને ફોર્મ માર્ગદર્શન.',
      en: 'End-to-end form guidance for EWS reservation certificates required for admissions and public sector applications.',
    },
    portal: { gu: 'ડિજિટલ ગુજરાત પોર્ટલ', en: 'Digital Gujarat Portal' },
    eligibility: {
      gu: 'પાત્ર બિનઅનામત અને આર્થિક રીતે નબળા કુટુંબો',
      en: 'Eligible economically weaker families under state criteria',
    },
    estimatedTime: { gu: '5–10 કામકાજના દિવસો', en: '5–10 working days' },
    keywords: ['ews', 'economically weaker', 'bin anamat', 'certificate', 'પ્રમાણપત્ર'],
    documents: [
      { id: 'ews-aadhaar', label: { gu: 'અરજદાર અને માતા-પિતાનું આધાર કાર્ડ', en: "Applicant's & parents' Aadhaar Cards" } },
      { id: 'ews-lc', label: { gu: 'શાળા છોડ્યાનું પ્રમાણપત્ર (L.C.)', en: 'School Leaving Certificate (L.C.)' } },
      { id: 'ews-income', label: { gu: 'કુટુંબનો આવકનો દાખલો', en: 'Family Income Certificate' } },
      { id: 'ews-ration', label: { gu: 'રેશન કાર્ડ અને લાઈટ બિલ', en: 'Ration Card & Electricity Bill' } },
      { id: 'ews-photo', label: { gu: 'પાસપોર્ટ સાઈઝનો ફોટો', en: 'Passport-size photograph' } },
    ],
  },
  {
    id: 'e-shram-card',
    category: 'labor',
    featured: true,
    title: {
      gu: 'ઈ-શ્રમ કાર્ડ (e-Shram)',
      en: 'e-Shram Card Registration',
    },
    shortDesc: {
      gu: 'અસંગઠિત ક્ષેત્રના શ્રમિકો માટે રાષ્ટ્રીય ઓળખ અને યોજના કાર્ડ.',
      en: 'National registration card for unorganized sector workers.',
    },
    description: {
      gu: 'અસંગઠિત ક્ષેત્રના કામદારો અને શ્રમિકો માટે કેન્દ્ર સરકારનું ઈ-શ્રમ કાર્ડ નોંધણી, અપડેટ અને સહાય યોજનાઓની સંપૂર્ણ માહિતી.',
      en: 'New registration, updates, and scheme guidance for unorganized sector workers under the e-Shram portal.',
    },
    portal: { gu: 'ઈ-શ્રમ / CSC પોર્ટલ', en: 'e-Shram / CSC Portal' },
    eligibility: {
      gu: '16 થી 59 વર્ષના અસંગઠિત ક્ષેત્રના શ્રમિકો',
      en: 'Unorganized sector workers aged 16 to 59',
    },
    estimatedTime: { gu: 'તે જ દિવસે નોંધણી', en: 'Same-day registration' },
    keywords: ['eshram', 'e-shram', 'shramik', 'labor', 'worker', 'ઈ-શ્રમ', 'શ્રમિક'],
    documents: [
      { id: 'esh-aadhaar', label: { gu: 'આધાર કાર્ડ', en: 'Aadhaar Card' } },
      { id: 'esh-mobile', label: { gu: 'આધાર સાથે લિંક મોબાઈલ નંબર', en: 'Aadhaar-linked mobile number' } },
      { id: 'esh-bank', label: { gu: 'બેંક પાસબુકની વિગત (IFSC સાથે)', en: 'Bank passbook details (with IFSC)' } },
      { id: 'esh-nominee', label: { gu: 'વારસદાર (નોમિની) ની વિગત', en: 'Nominee details' } },
    ],
  },
  {
    id: 'e-nirman-card',
    category: 'labor',
    title: {
      gu: 'ઈ-નિર્માણ શ્રમિક કાર્ડ',
      en: 'e-Nirman Worker Card',
    },
    shortDesc: {
      gu: 'બાંધકામ શ્રમિકો માટે ગુજરાત સરકારની કલ્યાણ કાર્ડ નોંધણી.',
      en: 'Gujarat construction worker welfare card & assistance schemes.',
    },
    description: {
      gu: 'બાંધકામ અને મજૂરી સાથે જોડાયેલા શ્રમિકો માટે ઈ-નિર્માણ કાર્ડ, નવીનીકરણ અને શૈક્ષણિક/આર્થિક સહાય યોજનાઓ માટે અરજી સહાય.',
      en: 'Registration, renewal, and financial assistance scheme filings for construction and labor workers in Gujarat.',
    },
    portal: { gu: 'ઈ-નિર્માણ પોર્ટલ', en: 'e-Nirman Portal' },
    eligibility: {
      gu: 'પાત્ર બાંધકામ અને અસંગઠિત શ્રમિકો',
      en: 'Eligible construction and daily-wage workers',
    },
    estimatedTime: { gu: 'અરજી અને ચકાસણી આધારિત', en: 'Subject to portal verification' },
    keywords: ['enirman', 'e-nirman', 'shramik', 'construction', 'majur', 'નિર્માણ', 'શ્રમિક'],
    documents: [
      { id: 'enr-aadhaar', label: { gu: 'આધાર કાર્ડ', en: 'Aadhaar Card' } },
      { id: 'enr-ration', label: { gu: 'રેશન કાર્ડની નકલ', en: 'Copy of Ration Card' } },
      { id: 'enr-bank', label: { gu: 'બેંક પાસબુકની નકલ', en: 'Bank passbook copy' } },
      { id: 'enr-work', label: { gu: 'બાંધકામ કામગીરીનું પ્રમાણપત્ર / સોગંદનામું', en: 'Work proof / employer declaration' } },
      { id: 'enr-photo', label: { gu: 'પાસપોર્ટ સાઈઝનો ફોટો', en: 'Passport-size photograph' } },
    ],
  },
  {
    id: 'vahali-dikari',
    category: 'welfare',
    featured: true,
    title: {
      gu: 'વહાલી દીકરી યોજના',
      en: 'Vahali Dikari Yojana',
    },
    shortDesc: {
      gu: 'દીકરીના શિક્ષણ અને ભવિષ્ય માટે રાજ્ય સરકારની આર્થિક સહાય યોજના.',
      en: 'State financial assistance scheme supporting daughters’ education and future.',
    },
    description: {
      gu: 'ગુજરાત સરકારની વહાલી દીકરી યોજના હેઠળ દીકરીના જન્મ, શાળા પ્રવેશ, ઉચ્ચ શિક્ષણ અને લગ્ન સમયે મળતી સહાય માટે ઓનલાઇન અરજી માર્ગદર્શન.',
      en: 'Guidance and application assistance for Gujarat’s Vahali Dikari scheme supporting milestones in a daughter’s education and life.',
    },
    portal: { gu: 'ડિજિટલ ગુજરાત / મહિલા અને બાળ વિકાસ', en: 'Digital Gujarat / Women & Child Dev.' },
    eligibility: {
      gu: 'ગુજરાતની પાત્ર દીકરીઓના માતા-પિતા',
      en: 'Eligible families with daughters in Gujarat',
    },
    estimatedTime: { gu: 'અરજી ચકાસણી આધારિત', en: 'Subject to department verification' },
    keywords: ['vahali', 'vhala', 'dikari', 'dikri', 'girl', 'daughter', 'yojana', 'દીકરી', 'વહાલી'],
    documents: [
      { id: 'vd-birth', label: { gu: 'દીકરીનું જન્મ પ્રમાણપત્ર', en: "Daughter's Birth Certificate" } },
      { id: 'vd-parents', label: { gu: 'માતા-પિતાનું આધાર કાર્ડ', en: "Parents' Aadhaar Cards" } },
      { id: 'vd-income', label: { gu: 'કુટુંબનો આવકનો દાખલો', en: 'Family Income Certificate' } },
      { id: 'vd-bank', label: { gu: 'બેંક પાસબુકની નકલ', en: 'Bank passbook copy' } },
      { id: 'vd-marriage', label: { gu: 'માતા-પિતાનું લગ્ન પ્રમાણપત્ર (જરૂર મુજબ)', en: "Parents' Marriage Certificate (as applicable)" } },
    ],
  },
  {
    id: 'kuvarbai-mameru',
    category: 'welfare',
    title: {
      gu: 'કુંવરબાઈનું મામેરું યોજના',
      en: 'Kuvarbai nu Mameru Yojana',
    },
    shortDesc: {
      gu: 'આર્થિક રીતે નબળા પરિવારની દીકરીના લગ્ન માટે સહાય યોજના.',
      en: 'Marriage financial assistance scheme for daughters from eligible families.',
    },
    description: {
      gu: 'કુંવરબાઈનું મામેરું યોજના હેઠળ લગ્ન સહાય મેળવવા માટે પાત્રતા ચકાસણી, જરૂરી દસ્તાવેજ માર્ગદર્શન અને ઓનલાઇન અરજી સુવિધા.',
      en: 'Eligibility check, document preparation, and online filing support for Kuvarbai nu Mameru marriage assistance.',
    },
    portal: { gu: 'ઈ-સમાજ કલ્યાણ પોર્ટલ', en: 'e-Samaj Kalyan Portal' },
    eligibility: {
      gu: 'ગુજરાતના પાત્ર પરિવારોની દીકરીઓ',
      en: 'Eligible brides from qualifying Gujarat families',
    },
    estimatedTime: { gu: 'વિભાગીય ચકાસણી આધારિત', en: 'Subject to department approval' },
    keywords: ['kuvarbai', 'kunvarbai', 'mameru', 'marriage', 'lagna', 'yojana', 'કુંવરબાઈ', 'મામેરું'],
    documents: [
      { id: 'km-marriage', label: { gu: 'લગ્ન નોંધણી પ્રમાણપત્ર', en: 'Marriage Registration Certificate' } },
      { id: 'km-aadhaar', label: { gu: 'કન્યા અને માતા-પિતાનું આધાર કાર્ડ', en: "Bride's & parents' Aadhaar Cards" } },
      { id: 'km-income', label: { gu: 'પિતા/વાલીનો આવકનો દાખલો', en: "Father/Guardian's Income Certificate" } },
      { id: 'km-caste', label: { gu: 'જાતિનો દાખલો (લાગુ પડતો હોય તો)', en: 'Caste Certificate (if applicable)' } },
      { id: 'km-bank', label: { gu: 'કન્યાની બેંક પાસબુકની નકલ', en: "Bride's bank passbook copy" } },
    ],
  },
  {
    id: 'aadhaar-assistance',
    category: 'identity',
    title: {
      gu: 'આધાર કાર્ડ સહાય',
      en: 'Aadhaar Assistance',
    },
    shortDesc: {
      gu: 'આધાર સંબંધિત ઓનલાઇન સુધારા, પ્રિન્ટ અને લિંક માર્ગદર્શન.',
      en: 'Online guidance for Aadhaar updates, address proof support, and downloads.',
    },
    description: {
      gu: 'સરનામા સુધારા, દસ્તાવેજ અપડેટ, ઈ-આધાર ડાઉનલોડ અને આધાર સાથે સંકળાયેલી સરકારી પ્રક્રિયાઓ માટે વિશ્વસનીય સહાય.',
      en: 'Reliable support for document updates, address changes, e-Aadhaar downloads, and linking guidance.',
    },
    portal: { gu: 'UIDAI / CSC સેવા', en: 'UIDAI / CSC Services' },
    eligibility: {
      gu: 'તમામ નાગરિકો',
      en: 'All citizens',
    },
    estimatedTime: { gu: 'પ્રક્રિયા મુજબ', en: 'Varies by request' },
    keywords: ['aadhaar', 'adhar', 'uidai', 'update', 'download', 'આધાર'],
    documents: [
      { id: 'aad-card', label: { gu: 'હાલનું આધાર કાર્ડ', en: 'Existing Aadhaar Card' } },
      { id: 'aad-mobile', label: { gu: 'નોંધાયેલ મોબાઈલ નંબર', en: 'Registered mobile number' } },
      { id: 'aad-proof', label: { gu: 'ઓળખ / રહેઠાણનો માન્ય પુરાવો', en: 'Valid identity or address proof' } },
    ],
  },
  {
    id: 'ration-and-portal',
    category: 'identity',
    title: {
      gu: 'રેશન કાર્ડ અને સરકારી પોર્ટલ અરજીઓ',
      en: 'Ration Card & Portal Applications',
    },
    shortDesc: {
      gu: 'નામ ઉમેરવું/કાઢવું, સુધારા અને અન્ય ઓનલાઇન સરકારી ફોર્મ.',
      en: 'Ration card updates and general state or central portal online forms.',
    },
    description: {
      gu: 'ડિજિટલ ગુજરાત અને અન્ય સરકારી પોર્ટલ પરની વિવિધ ઓનલાઇન અરજીઓ, રેશન કાર્ડ સેવાઓ અને દસ્તાવેજ અપલોડ સહાય.',
      en: 'Support for ration card changes, e-KYC guidance, and general government portal applications.',
    },
    portal: { gu: 'ડિજિટલ ગુજરાત / CSC', en: 'Digital Gujarat / CSC' },
    eligibility: {
      gu: 'તમામ નાગરિકો અને પરિવારો',
      en: 'All citizens and households',
    },
    estimatedTime: { gu: 'સેવા મુજબ', en: 'Depends on service type' },
    keywords: ['ration', 'card', 'portal', 'form', 'online', 'ekyc', 'રેશન', 'પોર્ટલ'],
    documents: [
      { id: 'rat-card', label: { gu: 'રેશન કાર્ડની નકલ', en: 'Copy of Ration Card' } },
      { id: 'rat-aadhaar', label: { gu: 'સભ્યોના આધાર કાર્ડ', en: 'Family members’ Aadhaar Cards' } },
      { id: 'rat-proof', label: { gu: 'લાઈટ બિલ / સંબંધિત પુરાવો', en: 'Electricity bill / supporting proof' } },
    ],
  },
];

export const UI_STRINGS = {
  nav: {
    home: { gu: 'હોમ', en: 'Home' },
    services: { gu: 'સેવાઓ', en: 'Services' },
    checklist: { gu: 'યાદી', en: 'Checklist' },
    centre: { gu: 'સેન્ટર', en: 'Centre' },
  },
  openStatus: {
    open: { gu: 'હાલ ખુલ્લું છે', en: 'Open Now' },
    closed: { gu: 'હાલ બંધ છે', en: 'Closed Now' },
  },
  actions: {
    whatsapp: { gu: 'વોટ્સએપ કરો', en: 'WhatsApp' },
    call: { gu: 'કોલ કરો', en: 'Call' },
    directions: { gu: 'દિશા / નકશો', en: 'Directions' },
    share: { gu: 'શેર કરો', en: 'Share' },
    copied: { gu: 'કોપી થયું', en: 'Copied' },
    installApp: { gu: 'એપ ઇન્સ્ટોલ કરો', en: 'Install App' },
    installGuide: { gu: 'કેવી રીતે ઇન્સ્ટોલ કરવું', en: 'How to Install' },
    viewAll: { gu: 'બધી સેવાઓ જુઓ', en: 'View all' },
    saveService: { gu: 'યાદીમાં સાચવો', en: 'Save' },
    savedService: { gu: 'સાચવેલ છે', en: 'Saved' },
    close: { gu: 'બંધ કરો', en: 'Close' },
    sendInquiry: { gu: 'વોટ્સએપ પર પૂછપરછ મોકલો', en: 'Send Inquiry on WhatsApp' },
    reset: { gu: 'યાદી સાફ કરો', en: 'Clear checklist' },
    confirmReset: { gu: 'ખાતરી કરો', en: 'Confirm' },
    cancel: { gu: 'રદ કરો', en: 'Cancel' },
  },
  hero: {
    kicker: { gu: 'કેર ફાઉન્ડેશન જૂનાગઢ · CSC ID: 314166550017', en: 'Care Foundation Junagadh · CSC ID: 314166550017' },
    headline: {
      gu: 'સરકારી દાખલા અને યોજનાઓની વિશ્વસનીય ડિજિટલ સેવા.',
      en: 'Trusted digital access to certificates and welfare schemes.',
    },
    description: {
      gu: 'આવક, જાતિ, રહેઠાણના દાખલા, ઈ-શ્રમ કાર્ડ, વહાલી દીકરી અને કુંવરબાઈનું મામેરું જેવી તમામ સેવાઓ માટે જરૂરી દસ્તાવેજો તપાસો અને સીધો સંપર્ક કરો.',
      en: 'Check required documents for certificates, e-Shram cards, and Gujarat welfare schemes, then reach our Junagadh centre directly.',
    },
  },
  sections: {
    quickActions: { gu: 'ઝડપી સંપર્ક', en: 'Quick Actions' },
    featuredAreas: { gu: 'મુખ્ય સેવા વિભાગો', en: 'Service Categories' },
    popularServices: { gu: 'લોકપ્રિય સેવાઓ', en: 'Popular Services' },
    searchPlaceholder: {
      gu: 'સેવા અથવા યોજના શોધો (દા.ત. આવક, ઈ-શ્રમ, દીકરી)...',
      en: 'Search service or scheme (e.g. income, e-Shram)...',
    },
    noResults: {
      gu: 'તમારી શોધ મુજબ કોઈ સેવા મળી નથી.',
      en: 'No matching services found.',
    },
    documentsTitle: {
      gu: 'જરૂરી દસ્તાવેજો (ટિક કરીને તૈયાર રાખો)',
      en: 'Required Documents (tap to check off)',
    },
    portalLabel: { gu: 'પોર્ટલ', en: 'Portal' },
    eligibilityLabel: { gu: 'પાત્રતા', en: 'Eligibility' },
    timeLabel: { gu: 'અંદાજિત સમય', en: 'Estimated time' },
    checklistTitle: { gu: 'મારી દસ્તાવેજ યાદી', en: 'My Document Checklist' },
    checklistSubtitle: {
      gu: 'સેન્ટર આવતાં પહેલાં તૈયાર કરેલા દસ્તાવેજો અહીં સાચવો.',
      en: 'Track the documents you have gathered before visiting the centre.',
    },
    checklistEmpty: {
      gu: 'હજી સુધી કોઈ સેવા સાચવી નથી. સેવાઓ ટેબમાંથી કોઈ પણ સેવા ખોલીને દસ્તાવેજો ટિક કરો.',
      en: 'No saved checklists yet. Open any service from the Services tab to start checking off documents.',
    },
    browseServices: { gu: 'સેવાઓ જુઓ', en: 'Browse Services' },
    inquiryFormTitle: { gu: 'વોટ્સએપ પૂછપરછ મોકલો', en: 'Quick WhatsApp Inquiry' },
    inquiryFormSubtitle: {
      gu: 'તમારી વિગત ભરીને સીધો કેર હેલ્પ સેન્ટરને વોટ્સએપ મેસેજ મોકલો.',
      en: 'Compose a ready message to Care Help Centre on WhatsApp.',
    },
    nameLabel: { gu: 'તમારું નામ', en: 'Your name' },
    namePlaceholder: { gu: 'દા.ત. રમેશભાઈ પટેલ', en: 'e.g. Ramesh Patel' },
    serviceLabel: { gu: 'સેવા પસંદ કરો', en: 'Select service' },
    noteLabel: { gu: 'વધારાની નોંધ (વૈકલ્પિક)', en: 'Note (optional)' },
    notePlaceholder: { gu: 'દા.ત. કયા સમયે આવવું છે?', en: 'e.g. Preferred visit time' },
    hoursTitle: { gu: 'સેન્ટરનો સમય', en: 'Opening Hours' },
    contactTitle: { gu: 'સરનામું અને સંપર્ક', en: 'Address & Contact' },
    installSectionTitle: { gu: 'મોબાઈલ એપ તરીકે રાખો', en: 'Install as Mobile App' },
    installSectionDesc: {
      gu: 'આ એપ તમારા ફોનની હોમ સ્ક્રીન પર ઉમેરો જેથી ઇન્ટરનેટ વગર પણ દસ્તાવેજોની યાદી અને સેન્ટરનો સમય જોઈ શકો.',
      en: 'Add Care Junagadh to your home screen for fast access and offline document checklists.',
    },
    installedStatus: {
      gu: 'આ એપ તમારા ઉપકરણ પર ઇન્સ્ટોલ થયેલ છે.',
      en: 'This app is already installed on your device.',
    },
    offlineBanner: {
      gu: 'ઓફલાઈન મોડ — સાચવેલી માહિતી બતાવાઈ રહી છે.',
      en: 'Offline mode — showing saved app data.',
    },
  },
};

export function getCentreOpenStatus(nowDate = new Date()) {
  // Compute current day & minutes in IST (Asia/Kolkata)
  const istString = nowDate.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const istDate = new Date(istString);
  const dayIndex = istDate.getDay();
  const minutes = istDate.getHours() * 60 + istDate.getMinutes();

  const today = OPENING_HOURS.find((h) => h.dayIndex === dayIndex);
  const isOpenNow =
    !!today &&
    today.isOpen &&
    today.openMinutes !== undefined &&
    today.closeMinutes !== undefined &&
    minutes >= today.openMinutes &&
    minutes < today.closeMinutes;

  return {
    dayIndex,
    today,
    isOpenNow,
  };
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${CENTRE_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  return digits.slice(0, 10);
}

export function formatDocumentListMessage(service: ServiceItem, lang: Language): string {
  const numberedDocs = service.documents
    .map((doc, idx) => `${idx + 1}. ${doc.label[lang]}`)
    .join('\n');

  if (lang === 'gu') {
    return [
      `*${CENTRE_INFO.name.gu}*`,
      `CSC ID: ${CENTRE_INFO.cscId}`,
      '',
      `*સેવાનું નામ:* ${service.title.gu}`,
      `*પોર્ટલ:* ${service.portal.gu}`,
      `*અંદાજિત સમય:* ${service.estimatedTime.gu}`,
      '',
      '*જરૂરી ડોક્યુમેન્ટ્સની યાદી:*',
      numberedDocs,
      '',
      `સરનામું: ${CENTRE_INFO.address.gu}`,
      `સંપર્ક: ${CENTRE_INFO.phoneDisplay}`,
      'વેબસાઈટ: www.carejunagadh.in',
    ].join('\n');
  }

  return [
    `*${CENTRE_INFO.name.en}*`,
    `CSC ID: ${CENTRE_INFO.cscId}`,
    '',
    `*Service:* ${service.title.en}`,
    `*Portal:* ${service.portal.en}`,
    `*Estimated Time:* ${service.estimatedTime.en}`,
    '',
    '*Required Documents:*',
    numberedDocs,
    '',
    `Address: ${CENTRE_INFO.address.en}`,
    `Contact: ${CENTRE_INFO.phoneDisplay}`,
    'Website: www.carejunagadh.in',
  ].join('\n');
}

export function buildApplicantWhatsAppUrl(service: ServiceItem, lang: Language, rawMobile: string): string {
  const message = formatDocumentListMessage(service, lang);
  const mobile10 = normalizeIndianMobile(rawMobile);
  if (mobile10.length === 10) {
    return `https://wa.me/91${mobile10}?text=${encodeURIComponent(message)}`;
  }
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export const CATEGORY_THEME: Record<
  Exclude<ServiceCategory, 'all'>,
  { bg: string; icon: string; border: string; accent: string; softBar: string }
> = {
  certificates: {
    bg: 'bg-[#EFF6FF]',
    icon: 'text-[#1D4ED8]',
    border: 'border-[#BFDBFE]',
    accent: 'text-[#1E40AF]',
    softBar: 'bg-[#2563EB]',
  },
  labor: {
    bg: 'bg-[#FFFBEB]',
    icon: 'text-[#D97706]',
    border: 'border-[#FDE68A]',
    accent: 'text-[#B45309]',
    softBar: 'bg-[#D97706]',
  },
  welfare: {
    bg: 'bg-[#FFF1F2]',
    icon: 'text-[#BE185D]',
    border: 'border-[#FECDD3]',
    accent: 'text-[#9F1239]',
    softBar: 'bg-[#DB2777]',
  },
  identity: {
    bg: 'bg-[#E6F4F1]',
    icon: 'text-[#0A6660]',
    border: 'border-[#B8DFD9]',
    accent: 'text-[#074C47]',
    softBar: 'bg-[#0A6660]',
  },
};

