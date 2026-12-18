import {
  ArrowRight,
  Calendar,
  ExternalLink,
  MessageCircle,
  Star,
} from 'lucide-react';
import {
  BRAND_CONTACT,
  buildWhatsAppUrl,
  GOOGLE_REVIEWS,
} from '../data/prizmaData';

interface HeroContentProps {
  onExploreCourses: () => void;
  onBookDemo: () => void;
  onOpenCounselling: () => void;
}

export function HeroContent({
  onExploreCourses,
  onBookDemo,
  onOpenCounselling,
}: HeroContentProps) {
  const featuredReview = GOOGLE_REVIEWS[1];
  const whatsappUrl = buildWhatsAppUrl(
    'Hello Prizma Academy, I would like to book a free demo class and get course counselling.'
  );

  const handleScrollToReviews = () => {
    const el = document.getElementById('google-reviews');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-2xl">
      <p className="text-xs sm:text-sm font-semibold text-[#C5F42D] tracking-wide mb-4">
        Prizma Academy · Bengaluru &amp; Live Online Worldwide Since 2012
      </p>

      <h1 className="font-display text-white font-extrabold tracking-tight leading-[1.06] text-[clamp(2.15rem,4.3vw,3.7rem)]">
        Online German, French, Spanish &amp; Italian Courses{' '}
        <span className="text-[#C5F42D]">Built for Global Careers.</span>
      </h1>

      <p className="mt-5 text-base sm:text-lg text-white/88 leading-relaxed max-w-xl">
        Stop memorizing disconnected flashcards. Practise speaking live in 1-to-1 or small-group
        batches (CEFR A1–C2) with specialist trainers, session recordings, and exam readiness.
      </p>

      {/* Primary Lead-Generation CTAs: Free Demo, Free Counselling & WhatsApp */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onBookDemo}
          className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3.5 text-sm font-extrabold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer shadow-sm"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>Book a Free Demo</span>
        </button>

        <button
          type="button"
          onClick={onOpenCounselling}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer shadow-sm"
        >
          <span>Free Course Counselling</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#C5F42D]" aria-hidden="true" />
          <span>WhatsApp Us</span>
        </a>
      </div>

      <p className="mt-3 text-xs text-white/75">
        Not sure where to start?{' '}
        <button
          type="button"
          onClick={onExploreCourses}
          className="text-[#C5F42D] font-semibold hover:underline cursor-pointer"
        >
          Browse A1–C2 programmes &amp; syllabus details ↓
        </button>
      </p>

      {/* Verified Google Reviews Card Directly Below CTA Buttons */}
      <div
        aria-label="Verified Google Reviews Summary"
        className="mt-5 p-4 sm:p-5 rounded-2xl bg-[#161032]/84 backdrop-blur-md border border-white/15 max-w-xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {/* Official Google "G" Mark */}
            <span
              className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-xs"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="w-4.5 h-4.5">
                <path
                  fill="#4285F4"
                  d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.27 14.29c-.24-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                />
              </svg>
            </span>

            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-base font-extrabold text-white tabular-nums">
                  4.9
                </span>
                <div
                  className="flex items-center gap-0.5"
                  aria-label="5 out of 5 stars"
                >
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="w-3.5 h-3.5 fill-[#C5F42D] text-[#C5F42D]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-white/90">
                  Google Reviews
                </span>
              </div>
              <p className="text-xs text-white/70 mt-0.5 tabular-nums">
                1,600+ Verified Learner &amp; Parent Reviews · Bangalore &amp; Worldwide
              </p>
            </div>
          </div>

          <a
            href={BRAND_CONTACT.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#C5F42D] hover:underline whitespace-nowrap"
          >
            <span>Read on Google</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-3 pt-3 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <p className="text-xs text-white/85 leading-relaxed line-clamp-2">
            “{featuredReview.quote}”{' '}
            <span className="text-white/60 font-medium">
              — {featuredReview.reviewerName} · {featuredReview.courseContext}
            </span>
          </p>
          <button
            type="button"
            onClick={handleScrollToReviews}
            className="text-xs font-semibold text-white/90 hover:text-[#C5F42D] whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
          >
            All Stories ↓
          </button>
        </div>
      </div>

      {/* Verified Trust Proof — Clean Unboxed Typography */}
      <div className="mt-7 pt-6 border-t border-white/15 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
        <div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#C5F42D] tabular-nums">
            10K+
          </p>
          <p className="text-xs text-white/80 mt-0.5">Students Coached</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#C5F42D] tabular-nums">
            4.9★
          </p>
          <p className="text-xs text-white/80 mt-0.5">Google Rating</p>
        </div>
        <div>
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#C5F42D] tabular-nums">
            15 Yrs
          </p>
          <p className="text-xs text-white/80 mt-0.5">Teaching Mastery</p>
        </div>
      </div>
    </div>
  );
}
