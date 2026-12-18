import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  ExternalLink,
  Info,
  Layers,
  MessageCircle,
} from 'lucide-react';
import { CourseFinder } from '../components/CourseFinder';
import { TrainingModes } from '../components/TrainingModes';
import { MEDIA_DIMENSIONS } from '../data/mediaAssets';
import {
  buildWhatsAppUrl,
  CEFR_LEVELS,
  COURSES,
  OFFICIAL_EXAM_BODIES,
  type CEFRCode,
  type LanguageId,
} from '../data/prizmaData';

interface CoursesPageProps {
  selectedLanguage: LanguageId;
  selectedLevel: CEFRCode | null;
  onChangeLanguage: (languageId: LanguageId) => void;
  onChangeLevel: (level: CEFRCode | null) => void;
  onBookDemo: (language?: string, mode?: string) => void;
  onBackHome: () => void;
}

export function Courses({
  selectedLanguage,
  selectedLevel,
  onChangeLanguage,
  onChangeLevel,
  onBookDemo,
  onBackHome,
}: CoursesPageProps) {
  const course = COURSES.find((c) => c.id === selectedLanguage) || COURSES[0];
  const activeCefr =
    CEFR_LEVELS.find((l) => l.code === selectedLevel) || CEFR_LEVELS[0];

  const matchingExamBody = OFFICIAL_EXAM_BODIES.find((b) =>
    b.language.toLowerCase().includes(course.name.toLowerCase())
  );

  const whatsappCourseUrl = buildWhatsAppUrl(
    `Hello Prizma Academy, I want pre-enrolment details (batch schedule, level duration & fee quote) for the ${course.name} ${activeCefr.code} course.`
  );

  return (
    <div className="bg-[#F4F3FA]">
      {/* Page Header Band */}
      <section className="bg-[#161032] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-[#C5F42D] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </a>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#C5F42D] tracking-wide mb-2">
                {course.tagline}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {course.title}
              </h1>
              <p className="mt-4 text-base text-white/80 leading-relaxed">
                {course.fullDescription}
              </p>
            </div>

            {/* Language Switcher Tabs */}
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#23194D] rounded-xl border border-white/10"
              role="tablist"
              aria-label="Select course language"
            >
              {COURSES.map((item) => {
                const isActive = item.id === course.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onChangeLanguage(item.id)}
                    className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#C5F42D] text-[#161032]'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Course Overview & Pre-Enrolment Facts Split */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E3E0F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="rounded-2xl overflow-hidden border border-[#E3E0F3] min-h-[260px]">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  width={MEDIA_DIMENSIONS.course.width}
                  height={MEDIA_DIMENSIONS.course.height}
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Pre-Enrolment Quick Specs Box */}
              <div className="bg-[#F4F3FA] rounded-2xl p-5 sm:p-6 border border-[#E3E0F3] space-y-3 text-xs sm:text-sm">
                <p className="font-display text-sm font-bold text-[#161032]">
                  {course.name} Pre-Enrolment Fact Sheet
                </p>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#5B2EEA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#161032]">Typical Level Duration: </span>
                    <span className="text-[#161032]/75">{course.durationPerLevel}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Layers className="w-4 h-4 text-[#5B2EEA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#161032]">Batch Formats &amp; Slots: </span>
                    <span className="text-[#161032]/75">
                      {course.batchFormats} · {course.scheduleOptions}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#5B2EEA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-[#161032]">Included Study Kit: </span>
                    <span className="text-[#161032]/75">{course.studyKitSummary}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold text-[#5B2EEA] mb-2">
                  Programme Overview · {course.levelsCount} CEFR Levels Available
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#161032]">
                  Structured {course.name} Progression With Live Specialist Trainers
                </h2>

                <ul className="mt-6 space-y-3">
                  {course.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#161032]/82"
                    >
                      <Check
                        className="w-5 h-5 text-[#5B2EEA] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-5 border-t border-[#E3E0F3]">
                  <p className="text-xs font-bold text-[#161032] mb-2.5">
                    Who Joins Our {course.name} Track
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-[#161032]/78">
                    {course.targetAudience.map((aud) => (
                      <li key={aud} className="flex items-start gap-2">
                        <span className="text-[#5B2EEA] font-bold" aria-hidden="true">
                          —
                        </span>
                        <span>{aud}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-[#F4F3FA] border border-[#E3E0F3] flex items-start gap-3 text-xs text-[#161032]/75 leading-relaxed">
                  <Info className="w-4 h-4 text-[#5B2EEA] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong className="text-[#161032]">Exam Alignment &amp; Certification:</strong>{' '}
                    Course progression supports external examination pathways including{' '}
                    {course.examPrep.join(', ')}. Prizma Academy awards a Course Completion
                    Certificate upon completing your programme; external examination certificates
                    are administered and awarded separately by their official examining bodies.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookDemo(course.name)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-extrabold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book a Free {course.name} Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={whatsappCourseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5F42D]" aria-hidden="true" />
                  <span>WhatsApp for Fees &amp; Batches</span>
                </a>
                {matchingExamBody && (
                  <a
                    href={matchingExamBody.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-3.5 text-xs font-semibold text-[#161032] border border-[#161032]/20 hover:bg-[#F4F3FA] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>{matchingExamBody.name} Reference</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive CEFR Level Deep Dive */}
      <section className="py-14 sm:py-18 bg-[#F4F3FA] border-b border-[#E3E0F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold text-[#5B2EEA] mb-2">
              {course.name} CEFR Levels
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#161032]">
              Explore Level-by-Level Outcomes &amp; Typical Timelines
            </h2>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 mb-8">
            {CEFR_LEVELS.map((lvl) => {
              const active = activeCefr.code === lvl.code;
              return (
                <button
                  key={lvl.code}
                  type="button"
                  onClick={() => onChangeLevel(lvl.code)}
                  className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#161032] text-white border-[#161032]'
                      : 'bg-white text-[#161032] border-[#E3E0F3] hover:border-[#5B2EEA]/45'
                  }`}
                >
                  <span className="font-display text-lg font-extrabold block tabular-nums">
                    {lvl.code}
                  </span>
                  <span
                    className={`text-xs block mt-0.5 truncate ${
                      active ? 'text-[#C5F42D]' : 'text-[#161032]/65'
                    }`}
                  >
                    {lvl.title} · {lvl.typicalTimeline}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E3E0F3] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold text-[#5B2EEA]">
                {course.name} {activeCefr.code} · {activeCefr.stage} · {activeCefr.typicalTimeline}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#161032] mt-1">
                {course.name} {activeCefr.code} — {activeCefr.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#161032]/80 leading-relaxed">
                {activeCefr.description}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#F4F3FA] rounded-xl p-6 border border-[#E3E0F3]">
              <p className="text-xs font-bold text-[#161032] mb-3">
                Key Learning Outcomes
              </p>
              <ul className="space-y-2.5 text-sm text-[#161032]/80">
                {activeCefr.goals.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#5B2EEA] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <TrainingModes onSelectMode={(mode) => onBookDemo(course.name, mode)} />
      <CourseFinder preselectedLanguage={course.name} />
    </div>
  );
}
