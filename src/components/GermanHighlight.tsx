import { ArrowRight, BookOpen, Check, Ear, Info, Mic, PenTool } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { GERMAN_HIGHLIGHT_INFO, type CEFRCode } from '../data/prizmaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface GermanHighlightProps {
  onExploreGerman: (level?: CEFRCode) => void;
}

const GERMAN_LEVELS: { code: CEFRCode; label: string }[] = [
  { code: 'A1', label: 'Beginner' },
  { code: 'A2', label: 'Elementary' },
  { code: 'B1', label: 'Intermediate' },
  { code: 'B2', label: 'Upper Intermediate' },
  { code: 'C1', label: 'Advanced' },
  { code: 'C2', label: 'Proficiency' },
];

const FOUR_SKILLS = [
  { name: 'Speaking', detail: 'Live dialogue, pronunciation & fluency', Icon: Mic },
  { name: 'Listening', detail: 'Real-speed audio & native accents', Icon: Ear },
  { name: 'Reading', detail: 'Articles, correspondence & exam texts', Icon: BookOpen },
  { name: 'Writing', detail: 'Structured grammar, emails & essays', Icon: PenTool },
];

export function GermanHighlight({ onExploreGerman }: GermanHighlightProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="german-highlight"
      ref={ref}
      aria-labelledby="german-highlight-heading"
      className={`bg-[#161032] text-white py-16 sm:py-20 lg:py-24 reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left 7 Columns: Flagship German Curriculum */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#C5F42D] tracking-wide mb-2">
                Flagship Language Programme
              </p>
              <h2
                id="german-highlight-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight"
              >
                Make German Your Unfair Career Advantage.
              </h2>
              <p className="mt-4 text-base text-white/80 leading-relaxed max-w-2xl">
                Built for engineers, IT specialists, nurses, and university applicants—master live
                German from A1 through C2 with trainers who turn complex grammar into second nature.
              </p>

              {/* German A1–C2 Level Selector Tiles */}
              <div className="mt-8">
                <p className="text-xs font-semibold text-white/70 mb-3">
                  Available Online German Levels (Click any level to explore)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {GERMAN_LEVELS.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => onExploreGerman(item.code)}
                      className="group text-left p-4 rounded-xl bg-[#23194D] border border-white/10 hover:border-[#C5F42D] transition-colors duration-150 cursor-pointer"
                    >
                      <span className="font-display text-lg font-extrabold text-[#C5F42D] tabular-nums">
                        German {item.code}
                      </span>
                      <span className="block text-xs text-white/80 mt-0.5">{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Four Skill Areas */}
              <div className="mt-8 pt-7 border-t border-white/15">
                <p className="text-xs font-semibold text-[#C5F42D] mb-4">
                  Balanced Training Across All Four Language Skills
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {FOUR_SKILLS.map(({ name, detail, Icon }) => (
                    <div key={name} className="space-y-1.5">
                      <Icon className="w-4 h-4 text-[#C5F42D]" aria-hidden="true" />
                      <h3 className="font-display text-sm font-bold text-white">{name}</h3>
                      <p className="text-xs text-white/70 leading-relaxed">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-9">
              <button
                type="button"
                onClick={() => onExploreGerman()}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-extrabold tracking-wide text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors cursor-pointer"
              >
                <span>EXPLORE GERMAN COURSES</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Course Visual, Key Highlights & Certificate Distinction */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#23194D] rounded-2xl border border-white/10 overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={MEDIA_ASSETS.courseGermanStudy}
                alt="German study workspace overlooking classical European architecture"
                width={760}
                height={567}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  What Every German Batch Includes
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {GERMAN_HIGHLIGHT_INFO.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-white/82 leading-snug"
                    >
                      <Check
                        className="w-4 h-4 text-[#C5F42D] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Explicit Certificate Distinction */}
              <div className="mt-6 pt-5 border-t border-white/15 flex items-start gap-3 text-xs text-white/75 leading-relaxed">
                <Info className="w-4 h-4 text-[#C5F42D] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  <strong className="text-white font-semibold">Certification Clarity:</strong>{' '}
                  Prizma Academy issues a Course Completion Certificate upon finishing your level.
                  External official exam certificates (such as Goethe, TestDaF, and TELC) are
                  conducted and awarded independently by those official examining bodies; our
                  programmes prepare you thoroughly for them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
