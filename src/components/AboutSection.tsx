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
      className={`bg-[#F4F3FA] py-16 sm:py-20 lg:py-24 border-y border-[#E3E0F3] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Brand Story, Mission & Vision */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
                About Prizma Academy
              </p>
              <h2
                id="about-prizma-heading"
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
              >
                We Don’t Just Teach Vocabulary. We Build Global Voices.
              </h2>

              <p className="mt-5 text-base text-[#161032]/80 leading-relaxed">
                For 15 years, Prizma Academy has transformed hesitant beginners into confident
                international speakers—guiding engineers headed to Munich, students bound for
                Europe, and global professionals across every time zone.
              </p>
              <p className="mt-3.5 text-base text-[#161032]/80 leading-relaxed">
                Every live class pairs specialist trainers, structured CEFR milestones, and active
                speaking drills so you think in your new language rather than translating word by word.
              </p>

              {/* Mission & Vision Split */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-7 border-t border-[#E3E0F3]">
                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#161032] mb-2">
                    <Compass className="w-4 h-4 text-[#5B2EEA]" aria-hidden="true" />
                    <h3>Our Mission</h3>
                  </div>
                  <p className="text-sm text-[#161032]/75 leading-relaxed">
                    Empower learners everywhere to speak with clarity and cultural confidence
                    through accessible live foreign language coaching that unlocks global doors.
                  </p>
                </div>

                <div>
                  <div className="inline-flex items-center gap-2 text-sm font-bold text-[#161032] mb-2">
                    <Eye className="w-4 h-4 text-[#5B2EEA]" aria-hidden="true" />
                    <h3>Our Vision</h3>
                  </div>
                  <p className="text-sm text-[#161032]/75 leading-relaxed">
                    Set the benchmark for live online language education—renowned for dedicated
                    trainers, measurable fluency, and fearless global communicators.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookDemo}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Book a Demo Session</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onLearnMore}
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#161032] border border-[#161032]/20 hover:bg-white rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Inside Our Institute</span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Online Classroom Visual */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden border border-[#E3E0F3] bg-[#161032] flex-1 min-h-[360px] lg:min-h-[460px]">
              <img
                src={MEDIA_ASSETS.heroVirtualConversation}
                alt="Working professional speaking confidently during a live Prizma Academy online language session"
                width={1280}
                height={714}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover lg:h-full"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161032]/90 via-[#161032]/25 to-transparent" />

              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                <p className="text-xs font-semibold text-[#C5F42D] tracking-wide">
                  Bangalore Studio &amp; Worldwide Online Delivery
                </p>
                <p className="font-display text-lg sm:text-xl font-bold mt-1.5 leading-snug max-w-md">
                  Structured CEFR roadmaps taught live by seasoned foreign language specialists.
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
