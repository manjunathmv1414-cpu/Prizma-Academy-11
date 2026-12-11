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
      className="absolute left-0 right-0 top-full bg-white border-b border-[#E5E5E5] shadow-[0_20px_40px_-15px_rgba(20,33,61,0.14)] z-50"
      role="region"
      aria-label={`${activeCategory} submenu`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-7">
        {activeCategory === 'courses' && (
          <div className="grid grid-cols-12 gap-8 items-start">
            <div className="col-span-8">
              <p className="text-xs font-semibold text-[#2A9D8F] mb-4">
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
                    className="group flex items-start gap-4 p-3.5 rounded-xl border border-transparent hover:border-[#F3DADF] hover:bg-[#FFF5F6] text-left transition-colors duration-150 cursor-pointer"
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-[#14213D]/10 shrink-0">
                      <img
                        src={course.image}
                        alt={course.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#14213D] group-hover:text-[#2A9D8F] transition-colors">
                          {course.name}
                        </span>
                        <span className="text-xs text-[#1C2430]/55 tabular-nums">
                          · {course.levelsCount} Levels
                        </span>
                      </div>
                      <p className="text-xs text-[#1C2430]/70 mt-1 line-clamp-2">
                        {course.shortDescription}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="col-span-4 bg-[#14213D] text-white rounded-xl p-6 flex flex-col justify-between h-full">
              <div>
                <p className="text-xs font-semibold text-[#FDA4AF] mb-2">
                  Not sure where to begin?
                </p>
                <h4 className="text-base font-bold leading-snug">
                  Match your goal to the right CEFR level and schedule.
                </h4>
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
                className="mt-5 inline-flex items-center justify-center gap-2 bg-[#DC2626] text-white font-semibold text-xs px-4 py-2.5 rounded-lg hover:bg-[#B91C1C] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Open Course Finder</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {activeCategory === 'modes' && (
          <div>
            <p className="text-xs font-semibold text-[#2A9D8F] mb-4">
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
                  className="group p-5 rounded-xl border border-[#E5E5E5] hover:border-[#14213D]/30 hover:bg-[#FFF5F6] text-left transition-colors duration-150 cursor-pointer"
                >
                  <span className="text-xs font-semibold text-[#2A9D8F] tabular-nums">
                    {mode.number} · {mode.bestFor}
                  </span>
                  <h4 className="text-base font-bold text-[#14213D] mt-1.5 group-hover:text-[#2A9D8F] transition-colors">
                    {mode.title}
                  </h4>
                  <p className="text-xs text-[#1C2430]/75 mt-2 leading-relaxed">
                    {mode.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] mt-4">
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
              <p className="text-xs font-semibold text-[#2A9D8F]">
                Common European Framework of Reference (CEFR) Levels
              </p>
              <span className="text-xs text-[#1C2430]/60">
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
                  className="group p-4 rounded-xl border border-[#E5E5E5] hover:border-[#DC2626] hover:bg-[#FFF5F6] text-left transition-colors duration-150 cursor-pointer"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-lg font-extrabold text-[#14213D] tabular-nums group-hover:text-[#2A9D8F] transition-colors">
                      {level.code}
                    </span>
                    <span className="text-sm font-semibold text-[#1C2430]">
                      {level.title}
                    </span>
                    <span className="text-xs text-[#1C2430]/50 ml-auto">
                      {level.stage}
                    </span>
                  </div>
                  <p className="text-xs text-[#1C2430]/70 mt-1.5 line-clamp-2 leading-relaxed">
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
