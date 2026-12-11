import { ArrowLeft } from 'lucide-react';
import { AboutSection } from '../components/AboutSection';
import { BenefitsSection } from '../components/BenefitsSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { ProcessSection } from '../components/ProcessSection';
import { StatisticsSection } from '../components/StatisticsSection';

interface AboutPageProps {
  onBookDemo: () => void;
  onBackHome: () => void;
}

export function About({ onBookDemo, onBackHome }: AboutPageProps) {
  return (
    <div>
      <section className="bg-[#14213D] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-[#FDA4AF] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <p className="text-xs font-semibold text-[#FDA4AF] tracking-wide mb-2">
            About Prizma Academy · Kalyan Nagar, Bangalore &amp; Online Worldwide
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Learn a Language. Connect with the World.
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
      <FeaturesSection />
      <ProcessSection />
      <BenefitsSection />
    </div>
  );
}
