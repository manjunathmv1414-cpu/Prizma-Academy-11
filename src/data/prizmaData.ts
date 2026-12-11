export type PageRoute = 'home' | 'courses' | 'about' | 'contact';

export type LanguageId = 'german' | 'french' | 'spanish' | 'italian';

export type CEFRCode = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface CourseItem {
  id: LanguageId;
  name: string;
  title: string;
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
  highlights: string[];
}

export interface CEFRLevelItem {
  code: CEFRCode;
  title: string;
  stage: string;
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
  locationShort: 'Bangalore, India',
  locationFull: 'Kalyan Nagar, Bangalore, India',
  websiteUrl: 'https://prizmaacademy.com/',
  blogUrl: 'https://prizmaacademy.com/blog/',
  payNowUrl: 'https://prizmaacademy.com/',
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
    detail: 'Learners trained across India and abroad',
  },
  {
    id: 'rating',
    value: 4.9,
    suffix: '',
    decimals: 1,
    label: 'Google Rating',
    detail: 'Verified learner satisfaction score',
  },
  {
    id: 'experience',
    value: 15,
    suffix: '',
    decimals: 0,
    label: 'Years of Experience',
    detail: 'Dedicated foreign language education',
  },
  {
    id: 'reviews',
    value: 1600,
    suffix: '+',
    decimals: 0,
    label: 'Reviews',
    detail: 'Student and professional feedback',
  },
];

export const COURSES: CourseItem[] = [
  {
    id: 'german',
    name: 'German',
    title: 'German Language Course',
    shortDescription:
      'Learn German through structured online sessions, guided practice, and expert trainer support.',
    fullDescription:
      'Build real-world German proficiency from your first greeting to advanced fluency. Designed for university applicants, engineers, healthcare and IT professionals, and learners planning relocation or work across Germany, Austria, and Switzerland.',
    levelsCount: 6,
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    ctaLabel: 'Explore German',
    image: '/src/assets/images/course_german_study_1796986982842.jpg',
    imageAlt: 'Modern study desk with laptop and German language notebook overlooking European architecture',
    officialUrl: 'https://prizmaacademy.com/german-language-course-online/',
    examPrep: ['Goethe-Zertifikat', 'TestDaF', 'TELC'],
    highlights: [
      'Complete A1 to C2 CEFR pathway',
      'Live interactive speaking and listening drills',
      'Recorded sessions available for structured revision',
      'Guidance aligned with Goethe, TestDaF, and TELC exam formats',
    ],
  },
  {
    id: 'french',
    name: 'French',
    title: 'French Language Course',
    shortDescription:
      'Develop your French communication skills through interactive online learning.',
    fullDescription:
      'Gain clear pronunciation, structured grammar, and confident conversation skills in French. Ideal for career progression in multinational organizations, Canadian immigration goals, higher education, and global travel.',
    levelsCount: 6,
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    ctaLabel: 'Explore French',
    image: '/src/assets/images/course_french_study_1796986985076.jpg',
    imageAlt: 'Working professional studying French on a laptop beside sunlit Parisian-style windows',
    officialUrl: 'https://prizmaacademy.com/french-language-course-online/',
    examPrep: ['DELF', 'DALF', 'TEF / TCF'],
    highlights: [
      'Structured CEFR A1 through C2 progression',
      'Pronunciation coaching and conversational role-play',
      'Comprehensive e-books, audio practice, and assessments',
      'Flexible schedules for students and working professionals',
    ],
  },
  {
    id: 'spanish',
    name: 'Spanish',
    title: 'Spanish Language Course',
    shortDescription:
      'Build your Spanish language skills and improve your ability to communicate in everyday situations.',
    fullDescription:
      'Master one of the world’s most widely spoken languages with practical dialogue, solid grammar foundations, and cultural insights across Spain and Latin America.',
    levelsCount: 6,
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    ctaLabel: 'Explore Spanish',
    image: '/src/assets/images/course_spanish_study_1796986984676.jpg',
    imageAlt: 'Two young professionals practicing a live online Spanish conversation at a sunlit desk',
    officialUrl: 'https://prizmaacademy.com/spanish-language-course-online/',
    examPrep: ['DELE', 'SIELE'],
    highlights: [
      'Balanced training in speaking, listening, reading, and writing',
      'Interactive live sessions with experienced trainers',
      'Practical workplace and travel communication scenarios',
      'Structured progress tracking and completion certificate',
    ],
  },
  {
    id: 'italian',
    name: 'Italian',
    title: 'Italian Language Course',
    shortDescription:
      'Discover Italian through structured vocabulary, grammar, and practical communication training.',
    fullDescription:
      'Immerse yourself in Italian language and culture through engaging live lessons tailored for design, fashion, hospitality, university study in Italy, and personal enrichment.',
    levelsCount: 6,
    availableLevels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    ctaLabel: 'Explore Italian',
    image: '/src/assets/images/course_italian_study_1796986989773.jpg',
    imageAlt: 'Learner attending an online Italian lesson with notebook and laptop in natural courtyard daylight',
    officialUrl: 'https://prizmaacademy.com/italian-language-course-online/',
    examPrep: ['CILS', 'CELI'],
    highlights: [
      'Guided grammar, pronunciation, and natural conversational flow',
      'Cultural context woven into everyday language practice',
      'Focused 1-to-1 or live virtual classroom options',
      'Dedicated revision resources and regular progress checks',
    ],
  },
];

export const TRAINING_MODES: TrainingModeItem[] = [
  {
    id: '1-to-1',
    number: '01',
    title: 'Focused 1-to-1 Training',
    description:
      'Achieve focused learning with a dedicated trainer, personalised guidance, and custom dates.',
    ctaLabel: 'Explore 1-to-1 Training',
    image: '/src/assets/images/hero_professional_german_class_1796986980523.jpg',
    imageAlt: 'Working professional attending a private 1-to-1 online language session through a laptop',
    bestFor: 'Working professionals & fast-track learners',
    highlights: [
      '100% individual attention from a dedicated trainer',
      'Custom pacing aligned with your work calendar or exam date',
      'Tailored speaking feedback and targeted grammar practice',
    ],
  },
  {
    id: 'live-virtual',
    number: '02',
    title: 'Live Virtual Training',
    description:
      'Join instructor-led online sessions and participate in interactive learning from anywhere.',
    ctaLabel: 'Explore Live Classes',
    image: '/src/assets/images/hero_virtual_conversation_1796986984202.jpg',
    imageAlt: 'Learner participating in an interactive live virtual language classroom with peers online',
    bestFor: 'Interactive peer practice & structured cohorts',
    highlights: [
      'Real-time group discussions and partner speaking drills',
      'Morning, evening, and weekend schedule flexibility',
      'Recorded class access for convenient revision anytime',
    ],
  },
  {
    id: 'corporate',
    number: '03',
    title: 'Corporate Group Training',
    description:
      'Cost-effective and customised instructor-led training for corporate teams and enterprises.',
    ctaLabel: 'Explore Corporate Training',
    image: '/src/assets/images/course_spanish_study_1796986984676.jpg',
    imageAlt: 'Corporate team members participating in a guided online language training session',
    bestFor: 'Global teams, MNCs & cross-border projects',
    highlights: [
      'Curriculum tailored to business communication and client etiquette',
      'Flexible online or onsite delivery for distributed teams',
      'Periodic progress reports and attendance summaries for L&D teams',
    ],
  },
];

export const CEFR_LEVELS: CEFRLevelItem[] = [
  {
    code: 'A1',
    title: 'Beginner',
    stage: 'Foundation',
    description:
      'Build essential vocabulary, pronunciation, alphabet, and foundational grammar to introduce yourself and handle basic everyday exchanges.',
    goals: [
      'Introduce yourself and ask simple personal questions',
      'Understand familiar daily expressions and short phrases',
      'Navigate basic shopping, travel, and greeting scenarios',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'A2',
    title: 'Elementary',
    stage: 'Foundation',
    description:
      'Expand conversational confidence to handle routine tasks, describe background and daily life, and understand straightforward texts.',
    goals: [
      'Communicate in routine work, travel, and family situations',
      'Describe past experiences, immediate needs, and plans',
      'Read short messages, schedules, and practical notices',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'B1',
    title: 'Intermediate',
    stage: 'Independent User',
    description:
      'Develop independent communication to express opinions, handle workplace or university conversations, and write connected texts.',
    goals: [
      'Discuss work, study, travel, and personal ambitions clearly',
      'Handle unexpected situations while living or working abroad',
      'Understand main points of clear standard speech and articles',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'B2',
    title: 'Upper Intermediate',
    stage: 'Independent User',
    description:
      'Achieve natural fluency for professional meetings, university coursework, technical discussions, and structured written arguments.',
    goals: [
      'Interact smoothly and spontaneously with native speakers',
      'Comprehend complex articles and field-specific discussions',
      'Present clear viewpoints and detailed professional correspondence',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'C1',
    title: 'Advanced',
    stage: 'Proficient User',
    description:
      'Master nuanced, accurate expression for demanding academic research, leadership roles, and high-level international integration.',
    goals: [
      'Express ideas fluently without obvious searching for phrasing',
      'Understand long, demanding texts and subtle implicit meaning',
      'Produce well-structured reports, presentations, and essays',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
  {
    code: 'C2',
    title: 'Proficiency',
    stage: 'Proficient User',
    description:
      'Attain near-native command across spoken and written contexts, summarizing complex sources with precision and cultural fluency.',
    goals: [
      'Understand virtually everything heard or read with ease',
      'Reconstruct complex arguments coherently across registers',
      'Communicate subtle shades of meaning in formal and informal life',
    ],
    availableLanguages: ['german', 'french', 'spanish', 'italian'],
  },
];

export const FEATURES: FeatureItem[] = [
  {
    number: '01',
    title: 'Flexible Learning Schedule',
    description: 'Balance learning with professional and personal commitments.',
    iconName: 'CalendarClock',
  },
  {
    number: '02',
    title: 'Certified Expert Trainers',
    description: 'Learn with experienced language professionals.',
    iconName: 'Award',
  },
  {
    number: '03',
    title: 'Interactive Live Classes',
    description: 'Participate in real-time virtual sessions.',
    iconName: 'Video',
  },
  {
    number: '04',
    title: 'Comprehensive Study Materials',
    description: 'Use e-books, audio lessons, practice exercises, and videos.',
    iconName: 'BookOpen',
  },
  {
    number: '05',
    title: 'Four Language Skills',
    description: 'Develop speaking, listening, reading, and writing.',
    iconName: 'MessageSquare',
  },
  {
    number: '06',
    title: 'Affordable and Accessible Learning',
    description: 'Learn from home or office.',
    iconName: 'Globe',
  },
  {
    number: '07',
    title: 'Cultural Insights and Practice',
    description: 'Understand the cultural context of language communication.',
    iconName: 'Compass',
  },
  {
    number: '08',
    title: 'Progress Tracking and Assessments',
    description: 'Use quizzes, assignments, and progress reports.',
    iconName: 'BarChart3',
  },
  {
    number: '09',
    title: 'Certificate of Completion',
    description: 'Receive a course completion certificate after successful completion.',
    iconName: 'FileCheck',
  },
  {
    number: '10',
    title: 'Global Community and Networking',
    description: 'Connect with learners and expand cultural understanding.',
    iconName: 'Users',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    category: 'Career & Mobility',
    title: 'Career Opportunities',
    description:
      'Develop language skills that can support international career opportunities.',
  },
  {
    category: 'Everyday Fluency',
    title: 'Better Communication',
    description:
      'Communicate with people from different language and cultural backgrounds.',
  },
  {
    category: 'Global Perspective',
    title: 'Cultural Awareness',
    description:
      'Explore different cultures and understand global perspectives.',
  },
  {
    category: 'Higher Education',
    title: 'Study Abroad',
    description:
      'Build language proficiency for academic goals and international education.',
  },
  {
    category: 'World Travel',
    title: 'Travel with Confidence',
    description:
      'Improve communication during international travel.',
  },
  {
    category: 'Workplace Poise',
    title: 'Professional Confidence',
    description:
      'Develop confidence in professional and everyday conversations.',
  },
];

export const PROCESS_STEPS: ProcessStepItem[] = [
  {
    number: '01',
    title: 'Share Your Learning Goals',
    description: 'Tell us which language you want to learn and why.',
    iconName: 'Target',
  },
  {
    number: '02',
    title: 'Choose Your Language',
    description: 'Explore German, French, Spanish, or Italian.',
    iconName: 'Globe2',
  },
  {
    number: '03',
    title: 'Select Your Level',
    description: 'Identify your current proficiency or start with beginner training.',
    iconName: 'Layers',
  },
  {
    number: '04',
    title: 'Choose Your Training Mode',
    description: 'Select focused 1-to-1, live virtual, or corporate group training.',
    iconName: 'Laptop',
  },
  {
    number: '05',
    title: 'Start Learning',
    description: 'Attend structured classes with trainer guidance and practice.',
    iconName: 'PlayCircle',
  },
  {
    number: '06',
    title: 'Track Your Progress',
    description: 'Strengthen your language skills through assignments, assessments, and revision.',
    iconName: 'TrendingUp',
  },
];

export const GERMAN_HIGHLIGHT_INFO = [
  'Live interactive sessions with experienced German trainers',
  'Flexible morning, evening, or weekend schedules where available',
  'Recorded sessions for convenient revision between classes',
  'Structured study materials, audio exercises, and practice sheets',
  'Practical conversation exercises for daily and professional scenarios',
  'Guided German examination preparation aligned with CEFR milestones',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'german-working-professionals',
    title: 'German Language Course Online: Flexible Learning for Working Professionals',
    category: 'German Language',
    excerpt:
      'How structured evening, weekend, and 1-to-1 online German classes help full-time professionals build CEFR fluency without disrupting work commitments.',
    summaryPoints: [
      'Choosing between Focused 1-to-1 and Live Virtual cohorts based on your weekly calendar.',
      'Building consistent 20-minute daily speaking and listening habits alongside live classes.',
      'Mapping A1–B2 milestones to European work and relocation timelines.',
    ],
    image: '/src/assets/images/hero_professional_german_class_1796986980523.jpg',
    imageAlt: 'Working professional studying German online from a modern desk',
    url: 'https://prizmaacademy.com/blog/',
  },
  {
    id: 'best-way-learn-german-india',
    title: 'Best Way to Learn German Online in India: Complete Guide',
    category: 'Learning Guide',
    excerpt:
      'A practical roadmap to selecting the right CEFR level, balancing all four language skills, and preparing effectively for international recognition.',
    summaryPoints: [
      'Why live trainer feedback accelerates pronunciation and grammar accuracy over passive apps.',
      'How to combine e-books, audio drills, and live conversation for balanced skill growth.',
      'Understanding external certification pathways such as Goethe, TestDaF, and TELC.',
    ],
    image: '/src/assets/images/course_german_study_1796986982842.jpg',
    imageAlt: 'German study notebook and laptop on a sunlit desk',
    url: 'https://prizmaacademy.com/blog/',
  },
  {
    id: 'french-language-career-potential',
    title: 'Maximize Your Career Potential: How French Language Skills Pay Off',
    category: 'French Language',
    excerpt:
      'Discover how structured French communication opens doors across multinational teams, diplomacy, global hospitality, and international mobility.',
    summaryPoints: [
      'Key sectors in India and abroad that value bilingual French–English professionals.',
      'Progressing systematically from A1 basics to B2 workplace conversation confidence.',
      'Integrating cultural nuance into professional emails and client meetings.',
    ],
    image: '/src/assets/images/course_french_study_1796986985076.jpg',
    imageAlt: 'Professional taking French notes during an online training session',
    url: 'https://prizmaacademy.com/blog/',
  },
  {
    id: 'mistakes-avoid-german-abroad',
    title: 'Mistakes to Avoid When Learning German for Study or Work Abroad',
    category: 'Study Abroad',
    excerpt:
      'Avoid the most common pitfalls—from skipping speaking practice early to underestimating level timelines before university or visa deadlines.',
    summaryPoints: [
      'Starting active speaking practice from A1 instead of memorizing grammar rules in isolation.',
      'Planning realistic timelines across A1, A2, B1, and B2 before application deadlines.',
      'Using regular mock assessments and revision recordings to identify gaps early.',
    ],
    image: '/src/assets/images/hero_virtual_conversation_1796986984202.jpg',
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
      'We offer the full six-level CEFR German pathway: A1 (Beginner), A2 (Elementary), B1 (Intermediate), B2 (Upper Intermediate), C1 (Advanced), and C2 (Proficiency), alongside structured exam preparation.',
  },
  {
    id: 'faq-6',
    question: 'Are flexible class timings available?',
    answer:
      'Yes. Depending on your chosen language and delivery mode, you can opt for morning, afternoon, evening, or weekend slots—or arrange custom dates and times through Focused 1-to-1 Training.',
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
      'Yes. After successfully completing your course and assessments, you receive a Prizma Academy Course Completion Certificate. Please note that external certification exams such as Goethe, TestDaF, and TELC are administered and awarded separately by those official examining bodies; our training helps prepare you for them.',
  },
  {
    id: 'faq-10',
    question: 'How can I book a demo?',
    answer:
      'You can book a demo in under a minute using the Course Finder right below our hero section, by clicking the "Book a Demo" button in the navigation bar, or by calling or messaging our team directly on +91 9538 608 484.',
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
