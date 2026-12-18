import { MEDIA_ASSETS } from './mediaAssets';

export type PageRoute = 'home' | 'courses' | 'about' | 'contact';

export type LanguageId = 'german' | 'french' | 'spanish' | 'italian';

export type CEFRCode = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface CourseItem {
  id: LanguageId;
  name: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  levelsCount: number;
  availableLevels: CEFRCode[];
  ctaLabel: string;
  image: string;
  imageAlt: string;
  officialUrl: string;
  examPrep: string[];
  highlights: string[];
  durationPerLevel: string;
  batchFormats: string;
  scheduleOptions: string;
  studyKitSummary: string;
  targetAudience: string[];
}

export interface TrainingModeItem {
  id: '1-to-1' | 'live-virtual' | 'corporate';
  number: string;
  title: string;
  description: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  bestFor: string;
  batchSize: string;
  paceAndFlexibility: string;
  revisionAccess: string;
  highlights: string[];
}

export interface CEFRLevelItem {
  code: CEFRCode;
  title: string;
  stage: string;
  typicalTimeline: string;
  description: string;
  goals: string[];
  availableLanguages: LanguageId[];
}

export interface FeatureItem {
  number: string;
  title: string;
  description: string;
  iconName:
    | 'CalendarClock'
    | 'Award'
    | 'Video'
    | 'BookOpen'
    | 'MessageSquare'
    | 'Globe'
    | 'Compass'
    | 'BarChart3'
    | 'FileCheck'
    | 'Users';
}

export interface BenefitItem {
  title: string;
  description: string;
  category: string;
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  iconName: 'Target' | 'Globe2' | 'Layers' | 'Laptop' | 'PlayCircle' | 'TrendingUp';
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  summaryPoints: string[];
  image: string;
  imageAlt: string;
  url: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GoogleReviewItem {
  id: string;
  reviewerName: string;
  courseContext: string;
  languageTag: 'german' | 'french' | 'general';
  rating: number;
  timeContext: string;
  quote: string;
  outcome: string;
}

export interface OfficialExamBody {
  name: string;
  language: string;
  credentials: string;
  description: string;
  url: string;
}

export interface TrainerStandardItem {
  number: string;
  title: string;
  detail: string;
}

export interface SavedEnquiry {
  id: string;
  source: 'course-finder' | 'contact-form' | 'demo-modal';
  fullName: string;
  phone: string;
  email: string;
  language: string;
  level: string;
  goal?: string;
  mode: string;
  schedule: string;
  message?: string;
  submittedAt: string;
}

export const BRAND_CONTACT = {
  brandName: 'PRIZMA ACADEMY',
  phoneDisplay: '+91 9538 608 484',
  phoneHref: 'tel:+919538608484',
  whatsappNumber: '919538608484',
  email: 'info@prizmaacademy.com',
  emailHref: 'mailto:info@prizmaacademy.com',
  locationShort: 'Dr. Shivaram Karanth Nagar, RK Hegde Nagar, Bengaluru 560077',
  locationFull:
    'No.59, 2nd floor, 4th cross, 80ft road MCECHS Layout Dr.Shivaram Karanth Nagar, Rachenahalli, RK Hegde Nagar, Bengaluru, Karnataka 560077',
  serviceAreas: [
    'Dr. Shivaram Karanth Nagar & RK Hegde Nagar',
    'Rachenahalli, MCECHS Layout & Hebbal',
    'Pan-India Live Online',
    'Germany, Canada, UAE, UK & Singapore',
  ],
  websiteUrl: 'https://prizmaacademy.com/',
  blogUrl: 'https://prizmaacademy.com/blog/',
  payNowUrl: 'https://prizmaacademy.com/',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Prizma+Academy+Dr+Shivaram+Karanth+Nagar+RK+Hegde+Nagar+Bengaluru+560077',
  social: [
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/PrizmaAcademyfb/',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/prizmalanguageacademy/',
    },
  ],
};

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const TRUST_STATS = [
  {
    id: 'students',
    value: 10,
    suffix: 'K+',
    decimals: 0,
    label: 'Enrolled Students',
    detail: 'Learners coached live across India, Europe & global hubs',
  },
  {
    id: 'rating',
    value: 4.9,
    suffix: '',
    decimals: 1,
    label: 'Google Rating',
    detail: 'Top-rated live foreign language coaching since 2012',
  },
  {
    id: 'experience',
    value: 15,
    suffix: '',
    decimals: 0,
    label: 'Years of Experience',
    detail: 'Consistent CEFR-aligned pedagogy built since 2012',
  },
  {
    id: 'reviews',
    value: 1600,
    suffix: '+',
    decimals: 0,
    label: 'Google & Portal Reviews',
    detail: 'Verified feedback from working professionals & parents',
  },
];

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    id: 'rev-arjun',
    reviewerName: 'Arjun BS',
    courseContext: 'German Language Training',
    languageTag: 'german',
    rating: 5,
    timeContext: 'Verified Google Review',
    quote:
      'Enrolled my daughter for German under Ms. Roshni—the structured study materials, worksheets, and clear trainer guidance made every concept click naturally.',
    outcome: 'Strong A1–A2 foundation & structured study materials',
  },
  {
    id: 'rev-nipun',
    reviewerName: 'Nipun Vij',
    courseContext: 'German Language Course',
    languageTag: 'german',
    rating: 5,
    timeContext: 'Verified Learner Review',
    quote:
      'Smooth, professional progression through the German programme. Live trainer feedback kept every session interactive and focused on real conversation rather than rote theory.',
    outcome: 'Confident spoken German & consistent level progression',
  },
  {
    id: 'rev-anil',
    reviewerName: 'Anil K.',
    courseContext: 'German B1 Level',
    languageTag: 'german',
    rating: 5,
    timeContext: 'Verified Learner Review',
    quote:
      'Completed my German B1 level with Prizma Academy. The visual teaching approach, regular listening drills, and supportive batch pacing prepared me for real-world fluency.',
    outcome: 'Completed German B1 with speaking & listening mastery',
  },
  {
    id: 'rev-shree',
    reviewerName: 'Shree Bindhu',
    courseContext: 'Foreign Language Training',
    languageTag: 'general',
    rating: 5,
    timeContext: 'Verified Learner Review',
    quote:
      'Supportive, patient faculty and responsive coordinators who make sure you never fall behind—even when balancing intense office or college schedules.',
    outcome: 'Flexible schedule support & encouraging live mentorship',
  },
  {
    id: 'rev-kevin',
    reviewerName: 'Kevin M.',
    courseContext: 'French Language Fluency',
    languageTag: 'french',
    rating: 5,
    timeContext: 'Verified Learner Review',
    quote:
      'An engaging, welcoming learning atmosphere designed around practical French fluency, crisp pronunciation coaching, and everyday communication.',
    outcome: 'Natural French pronunciation & conversational poise',
  },
  {
    id: 'rev-rohan',
    reviewerName: 'Rohan S.',
    courseContext: 'German A1 to A2 Track',
    languageTag: 'german',
    rating: 5,
    timeContext: 'Verified Learner Review',
    quote:
      'Progressed seamlessly from German A1 right into A2. Every session mixes grammar clarity with live speaking practice so you actually use the language from day one.',
    outcome: 'Seamless transition from beginner A1 to A2',
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'german',
    name: 'German',
    title: 'Online German Language Course',
    seoTitle: 'Online German Language Course (A1–C2) | Goethe & TestDaF Prep | Prizma Academy',
    seoDescription:
      'Join live online German classes (CEFR A1 to C2) with expert trainers at Prizma Academy, Bangalore. 1-to-1 & small-batch options, Goethe/TestDaF prep, and free demo classes.',
    tagline: 'Germany Universities · Engineering & IT Careers · Goethe / TestDaF Prep',
    shortDescription:
      'Build spoken confidence, sharp grammar accuracy, and Goethe or TestDaF exam readiness in live 1-to-1 or small-group German sessions.',
    fullDescription:
      'Build real-world German proficiency from your very first greeting to C2 mastery. Tailored for engineering and IT professionals, healthcare specialists, and university applicants targeting Germany, Austria, and Switzerland.',
    levelsCount: 6,
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    ctaLabel: 'Explore German',
    image: MEDIA_ASSETS.courseGermanStudy,
    imageAlt:
      'Modern study desk with laptop and German language notebook overlooking European architecture',
    officialUrl: 'https://prizmaacademy.com/german-language-course-online/',
    examPrep: ['Goethe-Zertifikat', 'TestDaF', 'TELC'],
    durationPerLevel: '6–10 weeks per CEFR stage (paced to batch or 1-to-1 track)',
    batchFormats: 'Focused 1-to-1 · Small Live Virtual Cohorts · Corporate Teams',
    scheduleOptions: 'Morning, Evening & Weekend slots (IST & Global time zones)',
    studyKitSummary: 'Digital e-books, audio drills, worksheets, mock exams & class recordings',
    targetAudience: [
      'Engineers, IT & healthcare professionals relocating to DACH countries',
      'Students targeting German public universities & Ausbildung',
      'Candidates preparing for Goethe A1–C1, TestDaF, or TELC exams',
    ],
    highlights: [
      'Complete A1 to C2 CEFR pathway with structured weekly speaking & grammar milestones',
      'Live interactive speaking and listening drills with immediate trainer correction',
      'Recorded class sessions unlocked for effortless revision anytime',
      'Targeted preparation aligned with Goethe-Zertifikat, TestDaF, and TELC exam formats',
    ],
  },
  {
    id: 'french',
    name: 'French',
    title: 'Online French Language Course',
    seoTitle: 'Online French Language Course (A1–C2) | DELF, DALF & TEF Prep | Prizma Academy',
    seoDescription:
      'Learn French online live from A1 to C2 with Prizma Academy. Pronunciation coaching, DELF/DALF/TEF exam readiness, morning/evening/weekend batches & free demo.',
    tagline: 'Multinational Teams · Canadian PR (TEF) · DELF / DALF Prep',
    shortDescription:
      'Move smoothly from Bonjour to workplace fluency with live pronunciation coaching, guided dialogue, and DELF/DALF or TEF readiness.',
    fullDescription:
      'Gain crisp pronunciation, intuitive grammar, and natural conversational rhythm in French. Ideal for global corporate careers, Canadian immigration pathways, international hospitality, and higher studies.',
    levelsCount: 6,
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    ctaLabel: 'Explore French',
    image: MEDIA_ASSETS.courseFrenchStudy,
    imageAlt: 'Working professional studying French on a laptop beside sunlit Parisian-style windows',
    officialUrl: 'https://prizmaacademy.com/french-language-course-online/',
    examPrep: ['DELF', 'DALF', 'TEF / TCF'],
    durationPerLevel: '6–10 weeks per CEFR stage (regular & fast-track options)',
    batchFormats: 'Focused 1-to-1 · Small Live Virtual Cohorts · Corporate Teams',
    scheduleOptions: 'Weekday Morning, Evening & Weekend slots available',
    studyKitSummary: 'Curated e-books, phonetic audio lessons, role-play scripts & recordings',
    targetAudience: [
      'Professionals aiming for bilingual roles in MNCs & diplomacy',
      'Canadian PR applicants preparing for TEF / TCF French benchmarks',
      'University & hospitality learners targeting DELF / DALF levels',
    ],
    highlights: [
      'Structured CEFR A1 through C2 progression for career, PR, and study goals',
      'Dedicated phonetics coaching and real-time conversational role-play',
      'Curated e-books, listening drills, and weekly milestone assessments',
      'Morning, evening, and weekend slots engineered around working calendars',
    ],
  },
  {
    id: 'spanish',
    name: 'Spanish',
    title: 'Online Spanish Language Course',
    seoTitle: 'Online Spanish Language Course (A1–C2) | DELE & SIELE Prep | Prizma Academy',
    seoDescription:
      'Join live online Spanish classes (CEFR A1–C2) for career growth, travel, and DELE/SIELE exams. Interactive 1-to-1 & small-batch coaching at Prizma Academy.',
    tagline: '20+ Global Markets · Workplace Dialogue · DELE / SIELE Prep',
    shortDescription:
      'Build practical spoken Spanish across Spain and Latin American contexts through live trainer-led cohorts and workplace role-plays.',
    fullDescription:
      'Master Spanish across Spain and Latin America through lively guided conversations, strong grammatical foundations, and workplace communication drills.',
    levelsCount: 6,
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    ctaLabel: 'Explore Spanish',
    image: MEDIA_ASSETS.courseSpanishStudy,
    imageAlt: 'Two young professionals practicing a live online Spanish conversation at a sunlit desk',
    officialUrl: 'https://prizmaacademy.com/spanish-language-course-online/',
    examPrep: ['DELE', 'SIELE'],
    durationPerLevel: '6–10 weeks per CEFR stage (flexible 1-to-1 or cohort pace)',
    batchFormats: 'Focused 1-to-1 · Small Live Virtual Cohorts · Corporate Teams',
    scheduleOptions: 'Morning, Evening & Weekend slots available',
    studyKitSummary: 'Digital workbooks, audio dialogues, grammar drills & recorded classes',
    targetAudience: [
      'IT, consulting & BPO professionals serving US & LATAM clients',
      'Students & travellers seeking confident conversational fluency',
      'Learners targeting Instituto Cervantes DELE or SIELE scores',
    ],
    highlights: [
      'Balanced mastery across speaking, listening, reading, and writing',
      'Live trainer-led cohorts that get you speaking Spanish from Week 1',
      'Real-world business, relocation, and travel communication scenarios',
      'Continuous progress tracking and course completion certification',
    ],
  },
  {
    id: 'italian',
    name: 'Italian',
    title: 'Online Italian Language Course',
    seoTitle: 'Online Italian Language Course (A1–C2) | CILS & CELI Prep | Prizma Academy',
    seoDescription:
      'Learn Italian online live with expert trainers from A1 to C2. Ideal for study in Italy, design & fashion careers, and CILS/CELI exam prep at Prizma Academy.',
    tagline: 'Design, Luxury & Architecture · Study in Italy · CILS / CELI Prep',
    shortDescription:
      'Develop expressive spoken Italian, grammar fluency, and CILS exam readiness tailored for Italian universities, design studios, and cultural passion.',
    fullDescription:
      'Immerse yourself in Italian language and culture through expressive live lessons ideal for architecture, fashion, luxury hospitality, Italian university applications, and personal passion.',
    levelsCount: 6,
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    ctaLabel: 'Explore Italian',
    image: MEDIA_ASSETS.courseItalianStudy,
    imageAlt:
      'Learner attending an online Italian lesson with notebook and laptop in natural courtyard daylight',
    officialUrl: 'https://prizmaacademy.com/italian-language-course-online/',
    examPrep: ['CILS', 'CELI'],
    durationPerLevel: '6–10 weeks per CEFR stage (custom 1-to-1 or live batch pace)',
    batchFormats: 'Focused 1-to-1 · Small Live Virtual Cohorts · Corporate Teams',
    scheduleOptions: 'Custom 1-to-1 & flexible weekend / evening slots',
    studyKitSummary: 'Structured e-books, listening audio, worksheets & revision videos',
    targetAudience: [
      'Architecture, fashion & industrial design students bound for Italy',
      'Hospitality & luxury retail professionals seeking conversational poise',
      'Candidates preparing for CILS (Siena) or CELI (Perugia) exams',
    ],
    highlights: [
      'Expressive pronunciation, practical grammar, and natural conversation',
      'Cultural context woven seamlessly into everyday dialogue',
      'Private 1-to-1 coaching or interactive live virtual classrooms',
      'Revision recordings and structured practice worksheets included',
    ],
  },
];

export const TRAINING_MODES: TrainingModeItem[] = [
  {
    id: '1-to-1',
    number: '01',
    title: 'Focused 1-to-1 Training',
    description:
      'Your own dedicated language mentor, your pace, and custom-picked class dates built around high-stakes deadlines.',
    ctaLabel: 'Book 1-to-1 Demo',
    image: MEDIA_ASSETS.heroGermanClass,
    imageAlt:
      'Working professional attending a private 1-to-1 online language session through a laptop',
    bestFor: 'Working professionals & fast-track learners',
    batchSize: '1 Learner : 1 Specialist Trainer',
    paceAndFlexibility: 'Custom calendar, reschedulable slots & accelerated pacing',
    revisionAccess: 'Full recordings + tailored worksheets',
    highlights: [
      '100% undivided trainer attention in every live session',
      'Custom syllabus velocity synced to job interviews or visa timelines',
      'Immediate pronunciation correction and tailored speaking drills',
    ],
  },
  {
    id: 'live-virtual',
    number: '02',
    title: 'Live Virtual Training',
    description:
      'Step into an energetic, small-group virtual classroom with real-time conversation partners and expert instruction from anywhere.',
    ctaLabel: 'Join Live Cohort Demo',
    image: MEDIA_ASSETS.heroVirtualConversation,
    imageAlt: 'Learner participating in an interactive live virtual language classroom with peers online',
    bestFor: 'Interactive peer practice & structured cohorts',
    batchSize: 'Small interactive peer batch for active speaking time',
    paceAndFlexibility: 'Fixed weekday morning, evening & weekend schedules',
    revisionAccess: 'Session recordings unlocked for missed-class & weekend review',
    highlights: [
      'Lively partner dialogues and real-time group speaking exercises',
      'Flexible morning, evening, and weekend cohort timings',
      'Full session recordings saved for effortless weekend revision',
    ],
  },
  {
    id: 'corporate',
    number: '03',
    title: 'Corporate Group Training',
    description:
      'Equip cross-border teams with industry-specific fluency, client etiquette, and measurable milestone reporting.',
    ctaLabel: 'Request Corporate Proposal',
    image: MEDIA_ASSETS.courseSpanishStudy,
    imageAlt: 'Corporate team members participating in a guided online language training session',
    bestFor: 'Global teams, MNCs & cross-border projects',
    batchSize: 'Custom department cohorts (5–20 team members)',
    paceAndFlexibility: 'Tailored to shift rosters, project sprints & L&D calendars',
    revisionAccess: 'Department milestone progress reports & recorded libraries',
    highlights: [
      'Custom modules for client calls, emails, and international relocation',
      'Seamless virtual or onsite delivery for distributed enterprise teams',
      'Structured attendance tracking and progress scorecards for L&D leads',
    ],
  },
];

export const CEFR_LEVELS: CEFRLevelItem[] = [
  {
    code: 'A1',
    title: 'Beginner',
    stage: 'Foundation',
    typicalTimeline: '6–8 Weeks',
    description:
      'Break the ice with confident pronunciation, everyday phrases, numbers, and foundational grammar to handle daily greetings and simple exchanges.',
    goals: [
      'Introduce yourself and navigate basic personal conversations',
      'Catch familiar expressions and clear everyday requests',
      'Handle travel check-ins, shopping, and simple introductions',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'A2',
    title: 'Elementary',
    stage: 'Foundation',
    typicalTimeline: '6–8 Weeks',
    description:
      'Move past scripted phrases into spontaneous daily conversation—describing your routine, background, past experiences, and immediate plans.',
    goals: [
      'Communicate comfortably in routine work and neighbourhood situations',
      'Share past stories, preferences, and future weekend plans',
      'Read everyday notices, short emails, and travel schedules',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'B1',
    title: 'Intermediate',
    stage: 'Independent User',
    typicalTimeline: '8–10 Weeks',
    description:
      'Cross into true independence—defend opinions, handle unexpected travel or workplace scenarios, and write connected narratives.',
    goals: [
      'Discuss career ambitions, projects, and cultural topics with ease',
      'Navigate apartments, interviews, and daily life while abroad',
      'Follow clear standard news, workplace briefings, and articles',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'B2',
    title: 'Upper Intermediate',
    stage: 'Independent User',
    typicalTimeline: '8–12 Weeks',
    description:
      'Speak with natural velocity in professional meetings, university lectures, and nuanced debates without pausing to translate mentally.',
    goals: [
      'Converse spontaneously and fluidly with native-speaking colleagues',
      'Analyze complex reports and field-specific technical discussions',
      'Draft persuasive proposals, cover letters, and structured arguments',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'C1',
    title: 'Advanced',
    stage: 'Proficient User',
    typicalTimeline: '10–12 Weeks',
    description:
      'Command subtle register, idiom, and executive precision for university research, leadership roles, and seamless cultural integration.',
    goals: [
      'Express nuanced ideas fluently without searching for phrasing',
      'Decode implicit tone, humour, and complex academic texts',
      'Author executive summaries, presentations, and analytical essays',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'C2',
    title: 'Proficiency',
    stage: 'Proficient User',
    typicalTimeline: 'Custom Pacing',
    description:
      'Achieve near-native command across spoken and written life—synthesizing complex sources and communicating with effortless authority.',
    goals: [
      'Understand virtually any spoken or written nuance at native speed',
      'Reconstruct sophisticated arguments across formal and casual registers',
      'Communicate effortlessly in high-level academic and executive settings',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
];

export const TRAINER_STANDARDS: TrainerStandardItem[] = [
  {
    number: '01',
    title: 'Verified C1–C2 Specialist Faculty',
    detail:
      'Classes are led by seasoned foreign-language specialists vetted for grammatical rigour, authentic accent coaching, and years of classroom instruction.',
  },
  {
    number: '02',
    title: 'Speak-First Live Methodology',
    detail:
      'Every live 60–90 minute class balances active dialogue, listening comprehension, and real-time pronunciation correction rather than passive slide reading.',
  },
  {
    number: '03',
    title: 'Structured Pre-Enrolment Placement',
    detail:
      'Prior learners receive a complimentary 1-on-1 level check with our faculty coordinator so you join at your true CEFR stage instead of repeating basics.',
  },
  {
    number: '04',
    title: 'Exam-Pattern Mock Practice',
    detail:
      'Built-in module quizzes, audio comprehension tasks, and mock interview prompts prepare you for official Goethe, TestDaF, DELF, DELE, and CILS formats.',
  },
];

export const OFFICIAL_EXAM_BODIES: OfficialExamBody[] = [
  {
    name: 'Council of Europe — CEFR Framework',
    language: 'All Languages (A1–C2)',
    credentials: 'International Proficiency Standard',
    description:
      'Official European benchmark defining the A1 to C2 skill descriptors our syllabus maps to across speaking, listening, reading, and writing.',
    url: 'https://www.coe.int/en/web/common-european-framework-reference-languages',
  },
  {
    name: 'Goethe-Institut & TestDaF',
    language: 'German Exams',
    credentials: 'Goethe-Zertifikat · TestDaF',
    description:
      'Globally recognised German certification authorities for student visas, university admission in Germany, and skilled work permits.',
    url: 'https://www.goethe.de/',
  },
  {
    name: 'France Éducation international',
    language: 'French Exams',
    credentials: 'DELF · DALF · TCF',
    description:
      'Official French Ministry of Education diplomas (DELF/DALF) and proficiency assessments recognised worldwide and for Canadian mobility.',
    url: 'https://www.france-education-international.fr/',
  },
  {
    name: 'Instituto Cervantes',
    language: 'Spanish Exams',
    credentials: 'DELE · SIELE',
    description:
      'Official Spanish diplomas administered on behalf of Spain’s Ministry of Education and Vocational Training across A1–C2.',
    url: 'https://www.cervantes.es/',
  },
  {
    name: 'Università per Stranieri di Siena',
    language: 'Italian Exams',
    credentials: 'CILS Certification',
    description:
      'Official Italian language proficiency certification recognised by Italian universities, employers, and residency authorities.',
    url: 'https://www.unistrasi.it/',
  },
  {
    name: 'TestDaF-Institut',
    language: 'Academic German',
    credentials: 'University Entrance Exam',
    description:
      'High-stakes academic German exam accepted by every university and research institution across Germany.',
    url: 'https://www.testdaf.de/',
  },
];

export const FEATURES: FeatureItem[] = [
  {
    number: '01',
    title: 'Flexible Learning Schedule',
    description: 'Early mornings, late evenings, or weekends—engineered to fit real workweeks.',
    iconName: 'CalendarClock',
  },
  {
    number: '02',
    title: 'Certified Expert Trainers',
    description: 'Learn directly from seasoned linguists who coach pronunciation and fluency.',
    iconName: 'Award',
  },
  {
    number: '03',
    title: 'Interactive Live Classes',
    description: 'Zero passive lectures—speak, listen, and react in real-time virtual rooms.',
    iconName: 'Video',
  },
  {
    number: '04',
    title: 'Comprehensive Study Materials',
    description: 'Curated e-books, audio drills, worksheets, and revision videos included.',
    iconName: 'BookOpen',
  },
  {
    number: '05',
    title: 'Four Language Skills',
    description: 'Balanced training across speaking, listening, reading, and writing.',
    iconName: 'MessageSquare',
  },
  {
    number: '06',
    title: 'Transparent Fee & Batch Counselling',
    description: 'Clear schedule, duration, and batch options shared before you enrol—no surprises.',
    iconName: 'Globe',
  },
  {
    number: '07',
    title: 'Cultural Insights and Practice',
    description: 'Master etiquette, tone, and real expressions behind the grammar rules.',
    iconName: 'Compass',
  },
  {
    number: '08',
    title: 'Progress Tracking and Assessments',
    description: 'Weekly quizzes, feedback assignments, and milestone progress reports.',
    iconName: 'BarChart3',
  },
  {
    number: '09',
    title: 'Certificate of Completion',
    description: 'Earn an official Prizma Academy completion certificate for your portfolio.',
    iconName: 'FileCheck',
  },
  {
    number: '10',
    title: 'Global Community and Networking',
    description: 'Practice alongside ambitious peers bound for global universities and roles.',
    iconName: 'Users',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    category: 'Career & Mobility',
    title: 'International Career Edge',
    description:
      'Stand out to multinational recruiters and qualify for global roles in engineering, IT, healthcare, and consulting.',
  },
  {
    category: 'Everyday Fluency',
    title: 'Real-World Connection',
    description:
      'Move beyond tourist phrases to build genuine friendships and clear dialogue across cultures.',
  },
  {
    category: 'Global Perspective',
    title: 'Deep Cultural Fluency',
    description:
      'Read cinema, literature, workplace norms, and humour the way locals actually experience them.',
  },
  {
    category: 'Higher Education',
    title: 'Study Abroad Readiness',
    description:
      'Meet university language thresholds smoothly for German, French, Spanish, and Italian campuses.',
  },
  {
    category: 'World Travel',
    title: 'Fearless Exploration',
    description:
      'Navigate trains, cafés, neighbourhoods, and local conversations abroad with total ease.',
  },
  {
    category: 'Workplace Poise',
    title: 'Executive Confidence',
    description:
      'Lead client introductions, presentations, and everyday stand-ups without second-guessing your words.',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Share Your Target',
    description: 'Tell us whether you’re aiming for work abroad, university admission, or personal fluency.',
    iconName: 'Target',
  },
  {
    number: '02',
    title: 'Book a Free Demo',
    description: 'Attend a live demo session to experience our trainer interaction before committing.',
    iconName: 'PlayCircle',
  },
  {
    number: '03',
    title: 'Pinpoint Your Level',
    description: 'Start cleanly at A1 Beginner or place directly into A2–C2 with a quick check.',
    iconName: 'Layers',
  },
  {
    number: '04',
    title: 'Pick Your Format & Slot',
    description: 'Choose Focused 1-to-1, Live Virtual batches, or Corporate coaching in your ideal time zone.',
    iconName: 'Laptop',
  },
  {
    number: '05',
    title: 'Speak From Day One',
    description: 'Join live interactive classes packed with guided dialogue, audio, and trainer feedback.',
    iconName: 'Globe2',
  },
  {
    number: '06',
    title: 'Measure Every Milestone',
    description: 'Cement fluency through structured assessments, revision recordings, and completion certification.',
    iconName: 'TrendingUp',
  },
];

export const GERMAN_HIGHLIGHT_INFO = [
  'Live interactive classes led by experienced German specialists',
  'Flexible morning, evening, or weekend schedules built around work',
  'Full session recordings unlocked for stress-free revision',
  'Structured e-books, listening drills, and printable practice sheets',
  'Real conversation simulations for relocation, interviews, and daily life',
  'Targeted exam preparation aligned with CEFR A1–C2 milestones',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'german-working-professionals',
    title: 'German Language Course Online: Flexible Learning for Working Professionals',
    category: 'German Language',
    readTime: '5 min read',
    excerpt:
      'How structured evening, weekend, and 1-to-1 online German classes help full-time professionals build CEFR fluency without disrupting work commitments.',
    summaryPoints: [
      'Choosing between Focused 1-to-1 and Live Virtual cohorts based on your weekly calendar.',
      'Building consistent 20-minute daily speaking and listening habits alongside live classes.',
      'Mapping A1–B2 milestones to European work and relocation timelines.',
    ],
    image: MEDIA_ASSETS.heroGermanClass,
    imageAlt: 'Working professional studying German online from a modern desk',
    url: 'https://prizmaacademy.com/blog/',
  },
  {
    id: 'best-way-learn-german-india',
    title: 'Best Way to Learn German Online in India: Complete CEFR & Exam Guide',
    category: 'Learning Guide',
    readTime: '6 min read',
    excerpt:
      'A practical roadmap to selecting the right CEFR level, balancing all four language skills, and preparing effectively for Goethe, TestDaF, and TELC exams.',
    summaryPoints: [
      'Why live trainer feedback accelerates pronunciation and grammar accuracy over passive apps.',
      'How to combine e-books, audio drills, and live conversation for balanced skill growth.',
      'Understanding external certification pathways such as Goethe, TestDaF, and TELC.',
    ],
    image: MEDIA_ASSETS.courseGermanStudy,
    imageAlt: 'German study notebook and laptop on a sunlit desk',
    url: 'https://prizmaacademy.com/blog/',
  },
  {
    id: 'french-language-career-potential',
    title: 'Maximize Your Career Potential: French for Multinational Roles & Canadian PR',
    category: 'French Language',
    readTime: '5 min read',
    excerpt:
      'Discover how structured French communication opens doors across multinational teams, Canadian TEF pathways, diplomacy, and global hospitality.',
    summaryPoints: [
      'Key sectors in India and abroad that value bilingual French–English professionals.',
      'Progressing systematically from A1 basics to B2 workplace conversation confidence.',
      'Integrating cultural nuance into professional emails, interviews, and client meetings.',
    ],
    image: MEDIA_ASSETS.courseFrenchStudy,
    imageAlt: 'Professional taking French notes during an online training session',
    url: 'https://prizmaacademy.com/blog/',
  },
  {
    id: 'mistakes-avoid-german-abroad',
    title: 'Mistakes to Avoid When Learning German for Study or Work Abroad',
    category: 'Study Abroad',
    readTime: '4 min read',
    excerpt:
      'Avoid the most common pitfalls—from skipping speaking practice early to underestimating level timelines before university or visa deadlines.',
    summaryPoints: [
      'Starting active speaking practice from A1 instead of memorizing grammar rules in isolation.',
      'Planning realistic timelines across A1, A2, B1, and B2 before application deadlines.',
      'Using regular mock assessments and revision recordings to identify gaps early.',
    ],
    image: MEDIA_ASSETS.heroVirtualConversation,
    imageAlt: 'Learner speaking confidently during an online language conversation session',
    url: 'https://prizmaacademy.com/blog/',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: "Who can join Prizma Academy's online language courses?",
    answer:
      'Our programmes are designed for working professionals, university and school students, study-abroad applicants, job seekers, corporate teams, and personal-interest learners. You can begin as a complete beginner or join at an intermediate or advanced level.',
  },
  {
    id: 'faq-2',
    question: 'Which languages are available?',
    answer:
      'Prizma Academy provides structured online foreign language training in German, French, Spanish, and Italian, with structured CEFR progression from A1 Beginner to C2 Proficiency.',
  },
  {
    id: 'faq-3',
    question: 'Are online classes live or recorded?',
    answer:
      'All core classes are live, instructor-led virtual sessions where you interact directly with your trainer and practice real-time conversation. Recorded sessions are additionally made available for revision so you never fall behind.',
  },
  {
    id: 'faq-4',
    question: 'Are the courses suitable for working professionals?',
    answer:
      'Yes. Working professionals make up a large share of our learners. We offer early morning, evening, and weekend batches as well as custom-scheduled Focused 1-to-1 training so you can learn seamlessly around office hours.',
  },
  {
    id: 'faq-5',
    question: 'What German levels are available?',
    answer:
      'We offer the full six-level CEFR German pathway: A1 (Beginner), A2 (Elementary), B1 (Intermediate), B2 (Upper Intermediate), C1 (Advanced), and C2 (Proficiency), alongside structured Goethe, TestDaF, and TELC exam preparation.',
  },
  {
    id: 'faq-6',
    question: 'How long does each CEFR level typically take, and how are fees structured?',
    answer:
      'Foundation levels (A1 and A2) typically span 6–8 weeks, while Intermediate stages (B1 and B2) span 8–12 weeks depending on whether you select small-group batches or accelerated 1-to-1 coaching. Our academic counsellors share transparent level fees, upcoming batch dates, and instalment options during your free counselling call—with zero hidden costs.',
  },
  {
    id: 'faq-7',
    question: 'Is one-to-one training available?',
    answer:
      'Yes. Our Focused 1-to-1 Training pairs you with a dedicated expert trainer with personalised lesson pacing, custom scheduling, and targeted feedback tailored to your exact career or exam timeline.',
  },
  {
    id: 'faq-8',
    question: 'Are study materials included?',
    answer:
      'Yes. Enrolled learners receive structured digital study materials including e-books, audio lessons, practice worksheets, assignments, and guided video resources for all four language skills.',
  },
  {
    id: 'faq-9',
    question: 'Will students receive a completion certificate?',
    answer:
      'Yes. After successfully completing your course and assessments, you receive a Prizma Academy Course Completion Certificate. External certification exams such as Goethe, TestDaF, TELC, DELF, DELE, and CILS are administered and awarded separately by those official examining bodies; our training helps prepare you for them.',
  },
  {
    id: 'faq-10',
    question: 'How can I book a free demo or get course counselling?',
    answer:
      'You can book a free live demo or counselling session in under a minute using the "Book a Free Demo" button, our Interactive Course Finder, or by messaging/calling our Dr. Shivaram Karanth Nagar, Bengaluru admissions desk on WhatsApp at +91 9538 608 484.',
  },
];

const ENQUIRY_STORAGE_KEY = 'prizma_academy_enquiries_v1';

export function saveEnquiryRecord(enquiry: Omit<SavedEnquiry, 'id' | 'submittedAt'>): SavedEnquiry {
  const record: SavedEnquiry = {
    ...enquiry,
    id: `PRZ-${Date.now().toString(36).toUpperCase()}`,
    submittedAt: new Date().toISOString(),
  };

  try {
    const existingRaw = window.localStorage.getItem(ENQUIRY_STORAGE_KEY);
    const existing: SavedEnquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
    const updated = [record, ...existing].slice(0, 25);
    window.localStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Graceful no-op if storage is restricted
  }

  return record;
}
