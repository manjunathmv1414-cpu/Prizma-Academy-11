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
          <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
            The Prizma Academy Advantage
          </p>
          <h2
            id="features-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
          >
            Why 10,000+ Learners Chose Prizma Over Self-Study Apps.
          </h2>
          <p className="mt-3 text-base text-[#161032]/75 leading-relaxed">
            Ten structural pillars woven into every cohort and 1-to-1 track so your motivation turns
            into real spoken fluency.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {FEATURES.map((feature) => {
            const Icon = ICON_MAP[feature.iconName];
            return (
              <div
                key={feature.number}
                className="p-6 rounded-2xl bg-[#F4F3FA] border border-[#E3E0F3] hover:border-[#5B2EEA]/45 hover:bg-white transition-colors duration-150 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#5B2EEA] text-[#C5F42D] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#C5F42D]" aria-hidden="true" />
                    </div>
                    <span className="font-display text-xs font-bold text-[#161032]/40 tabular-nums">
                      {feature.number}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#161032] leading-snug">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#161032]/75 leading-relaxed">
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
