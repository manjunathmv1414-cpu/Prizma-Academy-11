import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import { BRAND_CONTACT, buildWhatsAppUrl } from '../data/prizmaData';

interface QuickQuestionItem {
  id: string;
  number: string;
  question: string;
  shortLabel: string;
  answer: string;
  bullets: string[];
  actionType: 'demo' | 'whatsapp' | 'scroll' | 'maps';
  actionLabel: string;
  scrollTarget?: string;
}

const QUICK_QUESTIONS: QuickQuestionItem[] = [
  {
    id: 'q1-languages',
    number: '01',
    question: 'What languages can I learn?',
    shortLabel: 'German · French · Spanish · Italian (A1–C2)',
    answer:
      'You can learn German, French, Spanish, and Italian across all six international CEFR levels from A1 Beginner to C2 Proficiency—structured for university admission, global tech/engineering careers, skilled migration, and confident conversation.',
    bullets: [
      'Complete CEFR A1 to C2 roadmap for every language',
      'Aligned with Goethe, TestDaF, TELC, DELF, DELE & CILS exams',
      'Suitable for complete beginners as well as intermediate learners',
    ],
    actionType: 'scroll',
    actionLabel: 'Explore All 4 Courses',
    scrollTarget: 'courses',
  },
  {
    id: 'q2-mode',
    number: '02',
    question: 'Is the training online or offline?',
    shortLabel: 'Live Online Worldwide · RK Hegde Nagar Hub',
    answer:
      'All core programmes are delivered live online worldwide so professionals and students can learn seamlessly from home, campus, or work across any time zone. Our academic studio and admissions center is located at Dr. Shivaram Karanth Nagar, Rachenahalli, RK Hegde Nagar, Bengaluru.',
    bullets: [
      'Live online virtual classrooms accessible across India & abroad',
      'Flexible IST & international morning, evening, and weekend batches',
      'Direct admissions support from our RK Hegde Nagar, Bengaluru desk',
    ],
    actionType: 'maps',
    actionLabel: 'View Bengaluru Center on Maps',
  },
  {
    id: 'q3-live',
    number: '03',
    question: 'Are classes live or recorded?',
    shortLabel: '100% Live Classes + Revision Recordings',
    answer:
      'Every core session is 100% live and instructor-led—you speak, practise pronunciation, and get instant grammar feedback from your trainer in real time. Full session recordings are also provided so you can revise anytime or catch up if work runs late.',
    bullets: [
      'Real-time speaking interaction rather than passive videos',
      'Immediate trainer correction on grammar and accent',
      'Revision recordings unlocked for missed-session backup',
    ],
    actionType: 'demo',
    actionLabel: 'Experience a Free Live Demo',
  },
  {
    id: 'q4-trainers',
    number: '04',
    question: 'Who will teach me?',
    shortLabel: 'Vetted C1–C2 Specialist Language Faculty',
    answer:
      'You learn from specialist foreign-language trainers vetted for C1–C2 mastery, classroom pedagogy, and patient mentoring—including faculty praised across 1,600+ verified learner and parent reviews for clear structured materials and conversational focus.',
    bullets: [
      'Seasoned linguists with structured bilingual clarity',
      'Dedicated mentor attention in Focused 1-to-1 Coaching',
      'Consistent weekly feedback and speaking assessments',
    ],
    actionType: 'scroll',
    actionLabel: 'View Faculty Standards',
    scrollTarget: 'trainer-credentials',
  },
  {
    id: 'q5-duration',
    number: '05',
    question: 'How long will the course take?',
    shortLabel: '6–12 Weeks per CEFR Level',
    answer:
      'Foundation stages (A1 and A2) typically span 6–8 weeks per level, while Independent levels (B1 and B2) span 8–12 weeks depending on whether you pick an accelerated 1-to-1 track or a steady weekday/weekend cohort.',
    bullets: [
      'A1 & A2 Foundation: typically 6–8 weeks per level',
      'B1 & B2 Intermediate: typically 8–12 weeks per level',
      'Custom fast-track schedules for visa or university deadlines',
    ],
    actionType: 'scroll',
    actionLabel: 'Compare CEFR Timelines',
    scrollTarget: 'levels',
  },
  {
    id: 'q6-cost',
    number: '06',
    question: 'What will it cost?',
    shortLabel: 'Transparent Fee Quote by Level & Format',
    answer:
      'Course fees depend on your chosen language, CEFR level, and format (Focused 1-to-1 Coaching vs. Small-Batch Live Virtual vs. Corporate Team Training). Our advisors share a clear written fee breakdown, upcoming batch dates, and payment options upfront—with study materials and recordings included.',
    bullets: [
      'Digital e-books, audio drills & recordings included at no extra charge',
      'Small-group cohort & personalised 1-to-1 pricing tiers',
      'Zero hidden fees—exact quote shared before enrolment',
    ],
    actionType: 'whatsapp',
    actionLabel: 'Get Exact Fee Quote on WhatsApp',
  },
  {
    id: 'q7-demo',
    number: '07',
    question: 'Can I attend a free demo?',
    shortLabel: 'Yes — Free 30-Min Live Demo & Level Check',
    answer:
      'Yes! Attend a complimentary live interactive demo session before paying anything. You will meet our trainer, experience live speaking drills, get a quick level placement check if you have prior basics, and confirm upcoming batch timings.',
    bullets: [
      '100% free 30-minute interactive trainer walkthrough',
      'Complimentary CEFR level check for prior learners',
      'Zero pressure or obligation to enrol',
    ],
    actionType: 'demo',
    actionLabel: 'Book Your Free Demo Now',
  },
  {
    id: 'q8-why',
    number: '08',
    question: 'Why should I choose Prizma Academy?',
    shortLabel: '15+ Years · 10,000+ Learners · 4.9★ Rating',
    answer:
      'With 15+ years of specialised foreign-language instruction since 2012, 10,000+ learners coached, and a 4.9★ rating across 1,600+ Google and portal reviews, Prizma Academy blends speak-first live classes, full revision recordings, and honest guidance around real schedules.',
    bullets: [
      '4.9★ rated across 1,600+ verified learner & parent reviews',
      'Official Course Completion Certificate + external exam readiness',
      'Built around working professionals, students & global relocators',
    ],
    actionType: 'scroll',
    actionLabel: 'Get Free Course Counselling',
    scrollTarget: 'course-finder',
  },
];

interface QuickQuestionsExplorerProps {
  onBookDemo: (language?: string) => void;
}

export function QuickQuestionsExplorer({
  onBookDemo,
}: QuickQuestionsExplorerProps) {
  const [activeId, setActiveId] = useState<string>(QUICK_QUESTIONS[0].id);

  const activeItem =
    QUICK_QUESTIONS.find((q) => q.id === activeId) || QUICK_QUESTIONS[0];

  const feeWhatsAppUrl = buildWhatsAppUrl(
    'Hi Prizma Academy, I am interested in joining your German language course. Please share the course details, fees and upcoming batch timings.'
  );

  const renderAction = (item: QuickQuestionItem, compact = false) => {
    const baseClass = compact
      ? 'inline-flex items-center gap-1.5 px-4 py-2 text-xs font-extrabold rounded-lg transition-colors cursor-pointer whitespace-nowrap'
      : 'inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-extrabold rounded-lg transition-colors cursor-pointer whitespace-nowrap';

    if (item.actionType === 'demo') {
      return (
        <button
          type="button"
          onClick={() => onBookDemo('German')}
          className={`${baseClass} bg-[#C5F42D] hover:bg-[#B4E619] text-[#161032]`}
        >
          <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{item.actionLabel}</span>
        </button>
      );
    }

    if (item.actionType === 'whatsapp') {
      return (
        <a
          href={feeWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseClass} bg-[#C5F42D] hover:bg-[#B4E619] text-[#161032]`}
        >
          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{item.actionLabel}</span>
        </a>
      );
    }

    if (item.actionType === 'maps') {
      return (
        <a
          href={BRAND_CONTACT.googleReviewsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseClass} bg-[#C5F42D] hover:bg-[#B4E619] text-[#161032]`}
        >
          <span>{item.actionLabel}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </a>
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          const target = item.scrollTarget
            ? document.getElementById(item.scrollTarget)
            : null;
          target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
        className={`${baseClass} bg-[#C5F42D] hover:bg-[#B4E619] text-[#161032]`}
      >
        <span>{item.actionLabel}</span>
        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      </button>
    );
  };

  return (
    <div
      className="mb-14 pb-14 border-b border-[#E3E0F3]"
      aria-label="8 Key Student Questions Answered"
    >
      {/* Mini Header Strip */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-1.5">
            Instant Pre-Enrolment Clarity · 8 Key Questions
          </p>
          <p className="font-display text-xl sm:text-2xl font-extrabold text-[#161032] tracking-tight">
            Click Any Question to Get Direct Answers Before You Enquire
          </p>
        </div>
        <a
          href={feeWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#5B2EEA] hover:underline whitespace-nowrap shrink-0"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>Prefer quick chat? Message us on WhatsApp →</span>
        </a>
      </div>

      {/* Desktop Interactive Split Explorer / Mobile Accordion Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 6 Columns: 8 Question Selectors */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
          {QUICK_QUESTIONS.map((item) => {
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                className={`rounded-xl border transition-colors ${
                  isActive
                    ? 'bg-white border-[#5B2EEA] shadow-[0_8px_22px_-12px_rgba(91,46,234,0.28)]'
                    : 'bg-white/80 border-[#E3E0F3] hover:bg-white hover:border-[#5B2EEA]/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-expanded={isActive}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`font-display text-xs font-extrabold tabular-nums shrink-0 ${
                        isActive ? 'text-[#5B2EEA]' : 'text-[#161032]/45'
                      }`}
                    >
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <span
                        className={`font-display text-sm font-bold block leading-snug ${
                          isActive ? 'text-[#5B2EEA]' : 'text-[#161032]'
                        }`}
                      >
                        {item.question}
                      </span>
                      <span className="text-[11px] text-[#161032]/60 block mt-0.5 truncate">
                        {item.shortLabel}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform lg:-rotate-90 ${
                      isActive ? 'rotate-180 text-[#5B2EEA]' : 'text-[#161032]/40'
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {/* Mobile & Tablet Inline Answer Panel (Hidden on lg+ where Spotlight shows on the right) */}
                {isActive && (
                  <div className="lg:hidden px-4 pb-4 pt-2 border-t border-[#E3E0F3] bg-[#F4F3FA]/60 rounded-b-xl">
                    <p className="text-xs sm:text-sm text-[#161032]/82 leading-relaxed">
                      {item.answer}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-[#161032]/75">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#5B2EEA] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {renderAction(item, true)}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right 6 Columns: Desktop Live Answer Spotlight Panel */}
        <aside
          aria-live="polite"
          className="hidden lg:flex lg:col-span-6 bg-[#161032] text-white rounded-2xl p-8 flex-col justify-between shadow-sm"
        >
          <div>
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/15">
              <span className="text-xs font-bold text-[#C5F42D] tabular-nums">
                Question {activeItem.number} of 08 · Direct Answer
              </span>
              <span className="text-xs text-white/65">
                {activeItem.shortLabel}
              </span>
            </div>

            <h3 className="font-display text-2xl font-extrabold text-white mt-6 leading-snug">
              {activeItem.question}
            </h3>

            <p className="mt-4 text-base text-white/85 leading-relaxed">
              {activeItem.answer}
            </p>

            <div className="mt-7 pt-6 border-t border-white/15">
              <p className="text-xs font-bold text-[#C5F42D] mb-3">
                Key Takeaways for Prospective Students
              </p>
              <ul className="space-y-3 text-sm text-white/82">
                {activeItem.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#C5F42D] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
            {renderAction(activeItem)}

            <button
              type="button"
              onClick={() => {
                const currentIdx = QUICK_QUESTIONS.findIndex(
                  (q) => q.id === activeId
                );
                const nextIdx = (currentIdx + 1) % QUICK_QUESTIONS.length;
                setActiveId(QUICK_QUESTIONS[nextIdx].id);
              }}
              className="text-xs font-semibold text-white/80 hover:text-[#C5F42D] transition-colors cursor-pointer whitespace-nowrap"
            >
              Next Question →
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
