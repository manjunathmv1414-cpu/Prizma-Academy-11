import { ArrowRight, Check } from 'lucide-react';
import { TRAINING_MODES } from '../data/prizmaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface TrainingModesProps {
  onSelectMode: (modeTitle: string) => void;
}

export function TrainingModes({ onSelectMode }: TrainingModesProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="training-modes"
      ref={ref}
      aria-labelledby="training-modes-heading"
      className={`bg-white py-16 sm:py-20 lg:py-24 reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
            Training Delivery Modes
          </p>
          <h2
            id="training-modes-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
          >
            Your Schedule. Your Pace. Zero Compromise.
          </h2>
          <p className="mt-3 text-base text-[#161032]/75 leading-relaxed">
            Whether you thrive in solo executive coaching, lively peer batches, or custom corporate
            cohorts, every session puts real live conversation front and centre.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {TRAINING_MODES.map((mode) => (
            <article
              key={mode.id}
              id={`mode-${mode.id}`}
              className="group bg-[#F4F3FA] rounded-2xl overflow-hidden border border-[#E3E0F3] hover:border-[#5B2EEA]/40 hover:shadow-[0_16px_36px_-18px_rgba(91,46,234,0.2)] transition-all duration-200 flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#161032]/10">
                <img
                  src={mode.image}
                  alt={mode.imageAlt}
                  width={1280}
                  height={714}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161032]/65 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 font-display text-xs font-extrabold text-[#161032] bg-[#C5F42D] px-3 py-1.5 rounded-md tabular-nums">
                  {mode.number}
                </span>
              </div>

              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#5B2EEA]">{mode.bestFor}</p>
                  <h3 className="font-display text-xl font-bold text-[#161032] mt-1.5">
                    {mode.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#161032]/78 leading-relaxed">
                    {mode.description}
                  </p>

                  <ul className="mt-5 space-y-2 pt-4 border-t border-[#E3E0F3]">
                    {mode.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-[#161032]/80"
                      >
                        <Check
                          className="w-4 h-4 text-[#5B2EEA] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E3E0F3]">
                  <button
                    type="button"
                    onClick={() => onSelectMode(mode.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors duration-150 cursor-pointer"
                  >
                    <span>{mode.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
