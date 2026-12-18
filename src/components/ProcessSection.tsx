import { Globe2, Laptop, Layers, PlayCircle, Target, TrendingUp } from 'lucide-react';
import { PROCESS_STEPS, type ProcessStepItem } from '../data/prizmaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const STEP_ICONS: Record<ProcessStepItem['iconName'], typeof Target> = {
  Target,
  Globe2,
  Layers,
  Laptop,
  PlayCircle,
  TrendingUp,
};

export function ProcessSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="how-it-works"
      ref={ref}
      aria-labelledby="process-heading"
      className={`bg-white py-16 sm:py-20 lg:py-24 reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
            How It Works
          </p>
          <h2
            id="process-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
          >
            Six Clear Moves From Curious Beginner to Confident Speaker.
          </h2>
          <p className="mt-3 text-base text-[#161032]/75 leading-relaxed">
            No guesswork, no wandering syllabus—just a straightforward path from your first enquiry
            to fluent real-world conversation.
          </p>
        </div>

        {/* Numbered process grid with horizontal connector track */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-8 left-6 right-6 h-px bg-[#E3E0F3]"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-7 lg:gap-5">
            {PROCESS_STEPS.map((step) => {
              const Icon = STEP_ICONS[step.iconName];
              return (
                <li key={step.number} className="relative flex flex-col">
                  <div className="flex items-center gap-4 lg:block">
                    <div className="relative z-10 w-16 h-16 rounded-2xl bg-[#5B2EEA] text-[#C5F42D] flex flex-col items-center justify-center shrink-0 border-4 border-white shadow-sm">
                      <Icon className="w-5 h-5 text-[#C5F42D]" aria-hidden="true" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-[#161032]/20 tabular-nums lg:mt-4 lg:block">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold text-[#161032] mt-3 lg:mt-2 leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#161032]/75 leading-relaxed">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
