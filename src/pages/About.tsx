import { ArrowLeft } from 'lucide-react';
import { AboutSection } from '../components/AboutSection';
import { BenefitsSection } from '../components/BenefitsSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { ProcessSection } from '../components/ProcessSection';
import { StatisticsSection } from '../components/StatisticsSection';
import { TrainerAuthoritySection } from '../components/TrainerAuthoritySection';

interface AboutPageProps {
  onBookDemo: () => void;
  onBackHome: () => void;
}

export function About({ onBookDemo, onBackHome }: AboutPageProps) {
  return (
    <div>
      <section className="bg-[#161032] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-[#C5F42D] transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </a>
          <p className="text-xs font-semibold text-[#C5F42D] tracking-wide mb-2">
            About Prizma Academy · RK Hegde Nagar, Bengaluru &amp; Online Worldwide
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Speak Beyond Borders. Connect With the World.
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            For 15 years, Prizma Academy has helped students, working professionals, and global
            organisations build authentic foreign language confidence through structured live
            instruction.
          </p>
        </div>
      </section>

      <AboutSection onLearnMore={onBookDemo} onBookDemo={onBookDemo} />
      <StatisticsSection />
      <TrainerAuthoritySection onBookDemo={() => onBookDemo()} />
      <GoogleReviewsSection />
      <FeaturesSection />
      <ProcessSection />
      <BenefitsSection />
    </div>
  );
}
