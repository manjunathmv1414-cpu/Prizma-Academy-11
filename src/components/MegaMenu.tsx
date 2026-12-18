import { ArrowRight } from 'lucide-react';
import { CEFR_LEVELS, COURSES, TRAINING_MODES, type CEFRCode, type LanguageId } from '../data/prizmaData';

export type MegaMenuCategory = 'courses' | 'modes' | 'levels' | null;

interface MegaMenuProps {
  activeCategory: MegaMenuCategory;
  onClose: () => void;
  onSelectCourse: (languageId: LanguageId) => void;
  onSelectMode: (modeId: string) => void;
  onSelectLevel: (level: CEFRCode) => void;
  onOpenCourseFinder: () => void;
}

export function MegaMenu({
  activeCategory,
  onClose,
  onSelectCourse,
  onSelectMode,
  onSelectLevel,
  onOpenCourseFinder,
}: MegaMenuProps) {
  if (!activeCategory) return null;

  return (
    <div
      className="absolute left-0 right-0 top-full bg-white border-b border-[#E3E0F3] shadow-[0_20px_40px_-15px_rgba(22,16,50,0.16)] z-50"
      role="region"
      aria-label={`${activeCategory} submenu`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-7">
        {activeCategory === 'courses' && (
          <div className="grid grid-cols-12 gap-8 items-start">
            <div className="col-span-8">
              <p className="text-xs font-semibold text-[#5B2EEA] mb-4">
                Structured Online Programmes (CEFR A1–C2)
              </p>
              <div className="grid grid-cols-2 gap-4">
                {COURSES.map((course) => (
                  <button
                    key={course.id}
                    type="button"
                    onClick={() => {
                      onSelectCourse(course.id);
                      onClose();
                    }}
                    className="group flex items-start gap-4 p-3.5 rounded-xl border border-transparent hover:border-[#5B2EEA]/25 hover:bg-[#F4F3FA] text-left transition-colors duration-150 cursor-pointer"
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#161032]/10 shrink-0">
                      <img
                        src={course.image}
                        alt={course.imageAlt}
                        width={760}
                        height={567}
                        referrerPolicy="no-referrer"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#161032] group-hover:text-[#5B2EEA] transition-colors">
                          {course.name}
                        </span>
                        <span className="text-xs text-[#161032]/55 tabular-nums">
                          · {course.levelsCount} Levels
                        </span>
                      </div>
                      <p className="text-xs text-[#161032]/70 mt-1 line-clamp-2">
                        {course.shortDescription}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-4 bg-[#161032] text-white rounded-xl p-6 flex flex-col justify-between h-full">
              <div>
                <p className="text-xs font-semibold text-[#C5F42D] mb-2">
                  Not sure where to begin?
                </p>
                <p className="text-base font-bold leading-snug">
                  Match your ambition to the exact CEFR level and time slot.
                </p>
                <p className="text-xs text-white/75 mt-2 leading-relaxed">
                  Use our interactive Course Finder for tailored guidance from our academic team.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  onOpenCourseFinder();
                  onClose();
                }}
                className="mt-5 inline-flex items-center justify-center gap-2 bg-[#C5F42D] text-[#161032] font-bold text-xs px-4 py-2.5 rounded-lg hover:bg-[#B4E619] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Open Course Finder</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {activeCategory === 'modes' && (
          <div>
            <p className="text-xs font-semibold text-[#5B2EEA] mb-4">
              Choose How You Learn
            </p>
            <div className="grid grid-cols-3 gap-6">
              {TRAINING_MODES.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    onSelectMode(mode.id);
                    onClose();
                  }}
                  className="group p-5 rounded-xl border border-[#E3E0F3] hover:border-[#5B2EEA]/40 hover:bg-[#F4F3FA] text-left transition-colors duration-150 cursor-pointer"
                >
                  <span className="text-xs font-semibold text-[#5B2EEA] tabular-nums">
                    {mode.number} · {mode.bestFor}
                  </span>
                  <p className="text-base font-bold text-[#161032] mt-1.5 group-hover:text-[#5B2EEA] transition-colors">
                    {mode.title}
                  </p>
                  <p className="text-xs text-[#161032]/75 mt-2 leading-relaxed">
                    {mode.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#161032] mt-4">
                    <span>{mode.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {activeCategory === 'levels' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-semibold text-[#5B2EEA]">
                Common European Framework of Reference (CEFR) Levels
              </p>
              <span className="text-xs text-[#161032]/60">
                Available across German, French, Spanish &amp; Italian
              </span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {CEFR_LEVELS.map((level) => (
                <button
                  key={level.code}
                  type="button"
                  onClick={() => {
                    onSelectLevel(level.code);
                    onClose();
                  }}
                  className="group p-4 rounded-xl border border-[#E3E0F3] hover:border-[#5B2EEA] hover:bg-[#F4F3FA] text-left transition-colors duration-150 cursor-pointer"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-lg font-extrabold text-[#161032] tabular-nums group-hover:text-[#5B2EEA] transition-colors">
                      {level.code}
                    </span>
                    <span className="text-sm font-semibold text-[#161032]">
                      {level.title}
                    </span>
                    <span className="text-xs text-[#161032]/55 ml-auto">
                      {level.stage}
                    </span>
                  </div>
                  <p className="text-xs text-[#161032]/70 mt-1.5 line-clamp-2 leading-relaxed">
                    {level.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
