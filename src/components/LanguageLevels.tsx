import { useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  CEFR_LEVELS,
  COURSES,
  type CEFRCode,
  type LanguageId,
} from '../data/prizmaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface LanguageLevelsProps {
  onExploreLevel: (level: CEFRCode, languageId: LanguageId) => void;
}

export function LanguageLevels({ onExploreLevel }: LanguageLevelsProps) {
  const { ref, isVisible } = useScrollAnimation();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [selectedLang, setSelectedLang] = useState<LanguageId>('german');

  const activeCourse = COURSES.find((c) => c.id === selectedLang) || COURSES[0];

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="levels"
      ref={ref}
      aria-labelledby="cefr-levels-heading"
      className={`bg-[#F4F3FA] py-16 sm:py-20 lg:py-24 border-y border-[#E3E0F3] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Language Availability Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              CEFR Progression Framework
            </p>
            <h2
              id="cefr-levels-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              From Your Very First Greeting to Near-Native Command.
            </h2>
            <p className="mt-3 text-base text-[#161032]/75 leading-relaxed">
              Climb cleanly through all six globally benchmarked CEFR stages—so every milestone
              counts toward university admission, visas, and global hiring.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center p-1 bg-white border border-[#E3E0F3] rounded-lg"
              role="tablist"
              aria-label="Filter CEFR levels by language"
            >
              {COURSES.map((course) => {
                const active = selectedLang === course.id;
                return (
                  <button
                    key={course.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedLang(course.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#5B2EEA] text-white'
                        : 'text-[#161032]/75 hover:text-[#161032]'
                    }`}
                  >
                    {course.name}
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByAmount('left')}
                aria-label="Scroll levels left"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white border border-[#E3E0F3] text-[#161032] hover:bg-[#161032] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount('right')}
                aria-label="Scroll levels right"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white border border-[#E3E0F3] text-[#161032] hover:bg-[#161032] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scrollable Track on Desktop, Responsive Grid on Mobile/Tablet */}
        <div
          ref={scrollContainerRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:overflow-x-auto lg:snap-x lg:snap-mandatory gap-5 pb-2 no-scrollbar"
        >
          {CEFR_LEVELS.filter((level) =>
            activeCourse.availableLevels.includes(level.code)
          ).map((level) => (
            <article
              key={`${selectedLang}-${level.code}`}
              className="lg:w-[320px] lg:shrink-0 lg:snap-start bg-white rounded-2xl p-6 border border-[#E3E0F3] hover:border-[#5B2EEA] transition-colors duration-150 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between pb-4 border-b border-[#E3E0F3]">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-extrabold text-[#161032] tabular-nums">
                      {level.code}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#161032]">
                      {level.title}
                    </h3>
                  </div>
                  <span className="text-xs font-semibold text-[#5B2EEA]">
                    {level.stage} · {level.typicalTimeline}
                  </span>
                </div>

                <p className="mt-4 text-sm text-[#161032]/78 leading-relaxed">
                  {level.description}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#161032] mb-2">
                    Key Communication Goals ({activeCourse.name})
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#161032]/75 leading-relaxed">
                    {level.goals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2">
                        <span className="text-[#5B2EEA] font-bold" aria-hidden="true">
                          —
                        </span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E3E0F3]">
                <button
                  type="button"
                  onClick={() => onExploreLevel(level.code, selectedLang)}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#5B2EEA] hover:text-[#4A21CC] transition-colors cursor-pointer"
                >
                  <span>
                    Explore {activeCourse.name} {level.code}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
