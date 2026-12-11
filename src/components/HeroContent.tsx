import { ArrowRight, Calendar } from 'lucide-react';

interface HeroContentProps {
  onExploreCourses: () => void;
  onBookDemo: () => void;
}

export function HeroContent({ onExploreCourses, onBookDemo }: HeroContentProps) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs sm:text-sm font-semibold text-[#FDA4AF] tracking-wide mb-4">
        Prizma Academy · Live Online Foreign Language Training
      </p>

      <h1 className="font-display text-white font-extrabold tracking-tight leading-[1.08] text-[clamp(2.25rem,4.4vw,3.75rem)]">
        Master a New Language.{' '}
        <span className="text-[#FDA4AF]">Unlock Global Opportunities.</span>
      </h1>

      <p className="mt-5 text-base sm:text-lg text-white/88 leading-relaxed max-w-xl">
        Learn German, French, Spanish and Italian online with expert trainers, interactive
        classes, and flexible learning options.
      </p>

      {/* Primary & Secondary CTAs */}
      <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
        <button
          type="button"
          onClick={onExploreCourses}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer shadow-sm"
        >
          <span>Explore Courses</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={onBookDemo}
          className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-4 h-4 text-[#FDA4AF]" aria-hidden="true" />
          <span>Book a Demo</span>
        </button>
      </div>

      <p className="mt-4 text-xs sm:text-sm text-white/70">
        Suitable for Students, Working Professionals and Global Language Learners.
      </p>

      {/* Verified Trust Proof — Clean Unboxed Typography */}
      <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
        <div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
            10K+
          </p>
          <p className="text-xs text-white/75 mt-0.5">Students</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
            4.9
          </p>
          <p className="text-xs text-white/75 mt-0.5">Google Rating</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
            15
          </p>
          <p className="text-xs text-white/75 mt-0.5">Years of Experience</p>
        </div>
      </div>
    </div>
  );
}
