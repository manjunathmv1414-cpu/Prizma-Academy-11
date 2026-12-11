import { ArrowRight, Compass, Eye } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface AboutSectionProps {
  onLearnMore: () => void;
  onBookDemo: () => void;
}

export function AboutSection({ onLearnMore, onBookDemo }: AboutSectionProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-prizma-heading"
      className={`bg-[#FFF5F6] py-16 sm:py-20 lg:py-24 border-y border-[#F3DADF] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Brand Story, Mission & Vision */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#DC2626] tracking-wide mb-2">
                About Prizma Academy
              </p>
              <h2
                id="about-prizma-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#14213D] tracking-tight leading-tight"
              >
                Your Partner in Global Language Learning.
              </h2>

              <p className="mt-5 text-base text-[#1C2430]/80 leading-relaxed">
                Prizma Academy is a foreign language institute providing online language education
                for learners interested in studying abroad, working internationally, communicating
                across cultures, and developing new skills.
              </p>
              <p className="mt-3.5 text-base text-[#1C2430]/80 leading-relaxed">
                Our approach focuses on accessible language learning, expert trainers, interactive
                classes, and structured progression.
              </p>

              {/* Mission & Vision Split */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-7 border-t border-[#E5E5E5]">
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#14213D] mb-2">
                    <Compass className="w-4 h-4 text-[#2A9D8F]" aria-hidden="true" />
                    <h3>Our Mission</h3>
                  </div>
                  <p className="text-sm text-[#1C2430]/75 leading-relaxed">
                    Empower individuals to communicate confidently in a globalized world through
                    accessible, high-quality foreign language education that fosters cultural
                    understanding and unlocks opportunities.
                  </p>
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#14213D] mb-2">
                    <Eye className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                    <h3>Our Vision</h3>
                  </div>
                  <p className="text-sm text-[#1C2430]/75 leading-relaxed">
                    Become a premier foreign language institute known for innovative teaching,
                    expert trainers, and shaping global citizens.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Book a Demo Session</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#14213D] border border-[#14213D]/25 hover:bg-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>About Our Institute</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Online Classroom Visual */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden border border-[#E5E5E5] bg-[#14213D] flex-1 min-h-[360px] lg:min-h-[460px]">
              <img
                src={MEDIA_ASSETS.heroVirtualConversation}
                alt="Working professional speaking confidently during a live Prizma Academy online language session"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/85 via-[#14213D]/20 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                <p className="text-xs font-semibold text-[#FDA4AF] tracking-wide">
                  Bangalore &amp; Worldwide Online Delivery
                </p>
                <p className="font-display text-lg sm:text-xl font-bold mt-1.5 leading-snug max-w-md">
                  Structured CEFR curriculum led by experienced foreign language trainers.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/80">
                  <span>Live Interactive Classes</span>
                  <span aria-hidden="true">·</span>
                  <span>Small Cohorts &amp; 1-to-1</span>
                  <span aria-hidden="true">·</span>
                  <span>Recorded Revision Support</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
