import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Info, Pause, Play } from 'lucide-react';

interface DistinctionSlide {
  id: string;
  number: string;
  eyebrow: string;
  heading: string;
  bigNumber: string;
  metricUnit: string;
  boldStatement: string;
  clarification: string;
}

const DISTINCTION_SLIDES: DistinctionSlide[] = [
  {
    id: 'slide-course-participations',
    number: '01',
    eyebrow: 'Important Distinction · Course Counts',
    heading: 'German Course Participations vs. Unique Students',
    bigNumber: '25,000',
    metricUnit: 'Course Participations',
    boldStatement:
      '25,000 course participations refers to participation in German language courses, not necessarily 25,000 unique students.',
    clarification:
      'Because an individual learner can enrol across multiple CEFR stages (such as A1, A2, and B1), total course participations reflect enrolments by course rather than distinct headcount.',
  },
  {
    id: 'slide-exam-participations',
    number: '02',
    eyebrow: 'Important Distinction · Examination Counts',
    heading: 'Examination Sittings vs. Unique Individuals',
    bigNumber: '192,000',
    metricUnit: 'Examination Participations',
    boldStatement:
      '192,000 examination participations refers to exam sittings, not necessarily unique individuals.',
    clarification:
      'Total examination figures represent individual test sittings across proficiency levels and sittings—including candidates taking sequential certifications—rather than unique people.',
  },
  {
    id: 'slide-school-students',
    number: '03',
    eyebrow: 'Important Distinction · School Cohorts',
    heading: 'Broader School Student Group vs. Course Enrolments',
    bigNumber: '150,000',
    metricUnit: 'School Students',
    boldStatement:
      'The 150,000 school students are a broader group and should not be counted as institute course enrolments.',
    clarification:
      'School students learning German in academic institutions belong to a wider educational cohort and are separate from direct institute course registrations.',
  },
];

export function ImportantDistinctionSlides() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced || isPaused) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % DISTINCTION_SLIDES.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const activeSlide = DISTINCTION_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? DISTINCTION_SLIDES.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % DISTINCTION_SLIDES.length);
  };

  return (
    <section
      id="important-distinction"
      aria-labelledby="important-distinction-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="bg-white py-14 sm:py-18 lg:py-20 border-b border-[#E3E0F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading + Slide Playback Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-9">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Important Distinction · Official Figures Explained</span>
            </div>
            <h2
              id="important-distinction-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              Read the Numbers Clearly: Participations, Exam Sittings &amp; School Learners.
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Auto-play distinction slides' : 'Pause distinction slides'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E3E0F3] text-[#161032] hover:border-[#5B2EEA] hover:text-[#5B2EEA] transition-colors cursor-pointer"
            >
              {isPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous distinction slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E3E0F3] text-[#161032] hover:bg-[#161032] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next distinction slide"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E3E0F3] text-[#161032] hover:bg-[#161032] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Big & Bold Active Slide Showcase Card */}
        <div
          aria-live="polite"
          className="bg-[#161032] text-white rounded-2xl p-6 sm:p-10 lg:p-12 border border-[#23194D] shadow-[0_18px_42px_-16px_rgba(22,16,50,0.38)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left 4 Columns: Big & Bold Headline Figure */}
            <div className="lg:col-span-4 pb-6 lg:pb-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-white/15">
              <p className="text-xs font-bold text-[#C5F42D] tracking-wide tabular-nums">
                Slide {activeSlide.number} of 03
              </p>
              <p className="font-display text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#C5F42D] tracking-tight leading-none mt-3 tabular-nums">
                {activeSlide.bigNumber}
              </p>
              <p className="font-display text-lg sm:text-xl font-bold text-white mt-3">
                {activeSlide.metricUnit}
              </p>
            </div>

            {/* Right 8 Columns: Relevant Slide Heading & Big Bold Statement */}
            <div className="lg:col-span-8">
              <p className="text-xs font-bold text-[#C5F42D] tracking-wide mb-2">
                {activeSlide.eyebrow}
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white/95 tracking-tight">
                {activeSlide.heading}
              </h3>

              <p className="mt-4 font-display text-xl sm:text-2xl lg:text-[30px] font-extrabold text-white leading-snug tracking-tight">
                {activeSlide.boldStatement}
              </p>

              <p className="mt-4 text-sm sm:text-base text-white/78 leading-relaxed max-w-2xl">
                {activeSlide.clarification}
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 3-Slide Navigation Cards (All 3 Distinctions Always Accessible & Crawlable) */}
        <div
          className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4"
          role="tablist"
          aria-label="Important distinction slides"
        >
          {DISTINCTION_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIndex(idx)}
                className={`text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#F4F3FA] border-[#5B2EEA] shadow-[0_10px_24px_-14px_rgba(91,46,234,0.35)]'
                    : 'bg-white border-[#E3E0F3] hover:border-[#5B2EEA]/45 hover:bg-[#F4F3FA]/50'
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#5B2EEA] tabular-nums">
                    {slide.bigNumber}
                  </span>
                  <span className="text-xs font-bold text-[#161032]/50 tabular-nums">
                    {slide.number}
                  </span>
                </div>
                <p className="font-display text-sm sm:text-base font-extrabold text-[#161032] mt-2 leading-snug">
                  {slide.heading}
                </p>
                <p className="text-xs text-[#161032]/75 mt-1.5 font-semibold leading-relaxed">
                  {slide.boldStatement}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
