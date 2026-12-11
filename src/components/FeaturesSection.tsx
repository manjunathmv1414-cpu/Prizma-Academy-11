import {
  Award,
  BarChart3,
  BookOpen,
  CalendarClock,
  Compass,
  FileCheck,
  Globe,
  MessageSquare,
  Users,
  Video,
} from 'lucide-react';
import { FEATURES, type FeatureItem } from '../data/prizmaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const ICON_MAP: Record<FeatureItem['iconName'], typeof CalendarClock> = {
  CalendarClock,
  Award,
  Video,
  BookOpen,
  MessageSquare,
  Globe,
  Compass,
  BarChart3,
  FileCheck,
  Users,
};

export function FeaturesSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="features"
      ref={ref}
      aria-labelledby="features-heading"
      className={`bg-white py-16 sm:py-20 lg:py-24 reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold text-[#DC2626] tracking-wide mb-2">
            The Prizma Academy Advantage
          </p>
          <h2
            id="features-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#14213D] tracking-tight leading-tight"
          >
            Why Learn With Prizma Academy?
          </h2>
          <p className="mt-3 text-base text-[#1C2430]/75 leading-relaxed">
            Ten foundational pillars built into every language programme to support measurable,
            confident progress from home or office.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.iconName];
            return (
              <div
                key={feature.number}
                className="p-6 rounded-2xl bg-[#FFF5F6] border border-[#F3DADF] hover:border-[#DC2626]/40 hover:bg-white transition-colors duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#DC2626] text-white flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-bold text-[#1C2430]/40 tabular-nums">
                      {feature.number}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#14213D] leading-snug">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#1C2430]/75 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
