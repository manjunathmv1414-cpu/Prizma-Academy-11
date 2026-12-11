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
      className={`bg-[#FFF5F6] py-16 sm:py-20 lg:py-24 border-y border-[#F3DADF] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Language Availability Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#DC2626] tracking-wide mb-2">
              CEFR Progression Framework
            </p>
            <h2
              id="cefr-levels-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#14213D] tracking-tight leading-tight"
            >
              From Your First Word to Advanced Fluency.
            </h2>
            <p className="mt-3 text-base text-[#1C2430]/75 leading-relaxed">
              Progress through structured language learning based on the Common European Framework
              of Reference for Languages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              className="inline-flex items-center p-1 bg-white border border-[#E5E5E5] rounded-lg"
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
                        ? 'bg-[#DC2626] text-white'
                        : 'text-[#1C2430]/75 hover:text-[#14213D]'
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
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white border border-[#E5E5E5] text-[#14213D] hover:bg-[#14213D] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount('right')}
                aria-label="Scroll levels right"
                className="w-10 h-10 inline-flex items-center justify-center rounded-lg bg-white border border-[#E5E5E5] text-[#14213D] hover:bg-[#14213D] hover:text-white transition-colors cursor-pointer"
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
              className="lg:w-[320px] lg:shrink-0 lg:snap-start bg-white rounded-2xl p-6 border border-[#E5E5E5] hover:border-[#2A9D8F] transition-colors duration-150 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between pb-4 border-b border-[#E5E5E5]">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-extrabold text-[#14213D] tabular-nums">
                      {level.code}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#14213D]">
                      {level.title}
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-[#2A9D8F]">{level.stage}</span>
                </div>

                <p className="mt-4 text-sm text-[#1C2430]/78 leading-relaxed">
                  {level.description}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold text-[#14213D] mb-2">
                    Key Communication Goals ({activeCourse.name})
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#1C2430]/75 leading-relaxed">
                    {level.goals.map((goal) => (
                      <li key={goal} className="flex items-start gap-2">
                        <span className="text-[#DC2626] font-bold" aria-hidden="true">
                          —
                        </span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5E5E5]">
                <button
                  type="button"
                  onClick={() => onExploreLevel(level.code, selectedLang)}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#DC2626] hover:text-[#B91C1C] transition-colors cursor-pointer"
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
