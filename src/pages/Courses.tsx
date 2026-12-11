import { ArrowLeft, ArrowRight, Check, ExternalLink, Info } from 'lucide-react';
import { CourseFinder } from '../components/CourseFinder';
import { TrainingModes } from '../components/TrainingModes';
import {
  CEFR_LEVELS,
  COURSES,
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

  return (
    <div className="bg-[#FFF5F6]">
      {/* Page Header Band */}
      <section className="bg-[#14213D] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-[#FDA4AF] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#FDA4AF] tracking-wide mb-2">
                Online Foreign Language Courses · CEFR A1–C2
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
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#1B2D4F] rounded-xl border border-white/10"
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
                    className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-[#DC2626] text-white'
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

      {/* Course Overview & Highlights Split */}
      <section className="py-14 sm:py-18 bg-white border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#E5E5E5] h-full min-h-[280px]">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold text-[#2A9D8F] mb-2">
                  Programme Overview · {course.levelsCount} CEFR Levels Available
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#14213D]">
                  Structured {course.name} Progression with Live Expert Trainers
                </h2>

                <ul className="mt-6 space-y-3">
                  {course.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#1C2430]/82"
                    >
                      <Check
                        className="w-5 h-5 text-[#2A9D8F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 p-4 rounded-xl bg-[#FFF5F6] border border-[#E5E5E5] flex items-start gap-3 text-xs text-[#1C2430]/75 leading-relaxed">
                  <Info className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <strong className="text-[#14213D]">Exam Alignment &amp; Certification:</strong>{' '}
                    Course progression supports external examination pathways including{' '}
                    {course.examPrep.join(', ')}. Prizma Academy awards a Course Completion
                    Certificate upon completing your programme; external examination certificates
                    are administered and awarded separately by their official examining bodies.
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onBookDemo(course.name)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors cursor-pointer"
                >
                  <span>Book a {course.name} Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={course.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#14213D] border border-[#14213D]/25 hover:bg-[#FFF5F6] rounded-lg transition-colors"
                >
                  <span>Official {course.name} Course Page</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive CEFR Level Deep Dive */}
      <section className="py-14 sm:py-18 bg-[#FFF5F6] border-b border-[#E5E5E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold text-[#2A9D8F] mb-2">
              {course.name} CEFR Levels
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#14213D]">
              Explore Level-by-Level Outcomes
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
                      ? 'bg-[#14213D] text-white border-[#14213D]'
                      : 'bg-white text-[#14213D] border-[#E5E5E5] hover:border-[#14213D]/40'
                  }`}
                >
                  <span className="font-display text-lg font-extrabold block tabular-nums">
                    {lvl.code}
                  </span>
                  <span
                    className={`text-xs block mt-0.5 truncate ${
                      active ? 'text-[#FDA4AF]' : 'text-[#1C2430]/65'
                    }`}
                  >
                    {lvl.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E5E5] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#2A9D8F]">
                {course.name} {activeCefr.code} · {activeCefr.stage}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#14213D] mt-1">
                {course.name} {activeCefr.code} — {activeCefr.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#1C2430]/80 leading-relaxed">
                {activeCefr.description}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#FFF5F6] rounded-xl p-6 border border-[#E5E5E5]">
              <p className="text-xs font-bold text-[#14213D] mb-3">
                Key Learning Outcomes
              </p>
              <ul className="space-y-2.5 text-sm text-[#1C2430]/80">
                {activeCefr.goals.map((goal) => (
                  <li key={goal} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5"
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
