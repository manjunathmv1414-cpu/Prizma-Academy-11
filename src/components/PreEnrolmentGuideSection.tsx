import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  TRAINING_MODES,
  type CEFRCode,
  type LanguageId,
} from '../data/prizmaData';
import { QuickQuestionsExplorer } from './QuickQuestionsExplorer';

interface PreEnrolmentGuideSectionProps {
  onBookDemo: (language?: string, mode?: string) => void;
  onSelectCourse: (languageId: LanguageId, level?: CEFRCode) => void;
}

const PRE_ENROLMENT_MILESTONES = [
  {
    step: '01',
    title: 'Attend a Free 30-Min Live Demo',
    detail:
      'Meet our specialist trainer online, sample our live speaking drills, and ask syllabus questions before spending a single rupee.',
  },
  {
    step: '02',
    title: 'Get a Free Level & Batch Plan',
    detail:
      'Receive transparent level duration, exact batch start dates, morning/evening/weekend slot options, and fee clarity from an academic advisor.',
  },
  {
    step: '03',
    title: 'Unlock Your Digital Study Kit',
    detail:
      'Enrolment includes structured e-books, listening audio files, worksheets, weekly quizzes, and recorded session playback for easy revision.',
  },
  {
    step: '04',
    title: 'Complete & Earn Certification Readiness',
    detail:
      'Finish module assessments to earn a Prizma Academy Completion Certificate and prepare for Goethe, TestDaF, DELF, DELE, or CILS exams.',
  },
];

export function PreEnrolmentGuideSection({
  onBookDemo,
  onSelectCourse,
}: PreEnrolmentGuideSectionProps) {
  const counsellingUrl = buildWhatsAppUrl(
    'Hi Prizma Academy, I am interested in joining your German language course. Please share the course details, fees and upcoming batch timings.'
  );

  return (
    <section
      id="pre-enrolment-guide"
      aria-labelledby="pre-enrolment-heading"
      className="bg-[#F4F3FA] py-16 sm:py-20 lg:py-24 border-y border-[#E3E0F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Interactive 8-Question Clarity Explorer directly BEFORE "Everything You Need to Know Before You Book a Class." */}
        <QuickQuestionsExplorer onBookDemo={(lang) => onBookDemo(lang)} />

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              Complete Pre-Enrolment Clarity
            </p>
            <h2
              id="pre-enrolment-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              Everything You Need to Know Before You Book a Class.
            </h2>
            <p className="mt-3 text-base text-[#161032]/75 leading-relaxed">
              Compare training formats, class pacing, study materials, and what happens from your
              first free demo to CEFR readiness—no ambiguity or surprises.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onBookDemo('German')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-extrabold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Book Free Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={counsellingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#C5F42D]" aria-hidden="true" />
              <span>WhatsApp for Fee &amp; Batch Dates</span>
            </a>
          </div>
        </div>

        {/* Comparison Table: 1-to-1 vs Live Virtual Cohort vs Corporate */}
        <div className="bg-white rounded-2xl border border-[#E3E0F3] overflow-hidden shadow-[0_10px_28px_-18px_rgba(22,16,50,0.16)]">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#161032] text-white">
                  <th
                    scope="col"
                    className="py-4 px-6 text-xs font-bold tracking-wide text-[#C5F42D]"
                  >
                    Pre-Enrolment Factor
                  </th>
                  {TRAINING_MODES.map((mode) => (
                    <th key={mode.id} scope="col" className="py-4 px-6 text-sm font-bold">
                      {mode.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E0F3] text-sm">
                <tr>
                  <th
                    scope="row"
                    className="py-4 px-6 font-semibold text-[#161032] bg-[#F4F3FA]/50"
                  >
                    Best Designed For
                  </th>
                  {TRAINING_MODES.map((mode) => (
                    <td key={mode.id} className="py-4 px-6 text-[#161032]/80">
                      {mode.bestFor}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-4 px-6 font-semibold text-[#161032] bg-[#F4F3FA]/50"
                  >
                    Batch Size &amp; Attention
                  </th>
                  {TRAINING_MODES.map((mode) => (
                    <td key={mode.id} className="py-4 px-6 text-[#161032]/80">
                      {mode.batchSize}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-4 px-6 font-semibold text-[#161032] bg-[#F4F3FA]/50"
                  >
                    Schedule &amp; Pacing
                  </th>
                  {TRAINING_MODES.map((mode) => (
                    <td key={mode.id} className="py-4 px-6 text-[#161032]/80">
                      {mode.paceAndFlexibility}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-4 px-6 font-semibold text-[#161032] bg-[#F4F3FA]/50"
                  >
                    Materials &amp; Recordings
                  </th>
                  {TRAINING_MODES.map((mode) => (
                    <td key={mode.id} className="py-4 px-6 text-[#161032]/80">
                      {mode.revisionAccess}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th
                    scope="row"
                    className="py-4 px-6 font-semibold text-[#161032] bg-[#F4F3FA]/50"
                  >
                    Start Next Step
                  </th>
                  {TRAINING_MODES.map((mode) => (
                    <td key={mode.id} className="py-4 px-6">
                      <button
                        type="button"
                        onClick={() => onBookDemo('German', mode.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B2EEA] hover:text-[#4A21CC] cursor-pointer whitespace-nowrap"
                      >
                        <span>{mode.ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 4-Step Pre-Enrolment Promise */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PRE_ENROLMENT_MILESTONES.map((item) => (
            <div
              key={item.step}
              className="bg-white rounded-2xl p-6 border border-[#E3E0F3] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-display text-xl font-extrabold text-[#5B2EEA] tabular-nums">
                    {item.step}
                  </span>
                  <Check className="w-4 h-4 text-[#5B2EEA]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-bold text-[#161032] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#161032]/75 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Syllabus Links by Language */}
        <div className="mt-8 bg-white rounded-xl border border-[#E3E0F3] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm font-semibold text-[#161032]">
            Want level-by-level CEFR outcomes and exam prep details first?
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
            {(
              [
                { id: 'german', label: 'German A1–C2' },
                { id: 'french', label: 'French A1–C2' },
                { id: 'spanish', label: 'Spanish A1–C2' },
                { id: 'italian', label: 'Italian A1–C2' },
              ] as const
            ).map((lang) => (
              <a
                key={lang.id}
                href={`/courses/${lang.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectCourse(lang.id, 'A1');
                }}
                className="text-[#5B2EEA] hover:underline whitespace-nowrap"
              >
                {lang.label} →
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
