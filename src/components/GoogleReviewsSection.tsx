import { useState } from 'react';
import { ExternalLink, Quote, Star } from 'lucide-react';
import { BRAND_CONTACT, GOOGLE_REVIEWS } from '../data/prizmaData';

type ReviewFilter = 'all' | 'german' | 'french-general';

export function GoogleReviewsSection() {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const filteredReviews = GOOGLE_REVIEWS.filter((rev) => {
    if (filter === 'all') return true;
    if (filter === 'german') return rev.languageTag === 'german';
    return rev.languageTag === 'french' || rev.languageTag === 'general';
  });

  return (
    <section
      id="google-reviews"
      aria-labelledby="google-reviews-heading"
      className="bg-[#F4F3FA] py-16 sm:py-20 lg:py-24 border-b border-[#E3E0F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Google Rating Summary Card */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              Verified Google Reviews
            </p>
            <h2
              id="google-reviews-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              Rated 4.9 Stars by Learners Who Speak It Every Day.
            </h2>
            <p className="mt-3 text-base text-[#161032]/75 leading-relaxed">
              Real words from students, parents, and working professionals across Bangalore and
              around the world who trained live with Prizma Academy.
            </p>
          </div>

          <div className="bg-[#161032] text-white rounded-2xl p-5 sm:p-6 flex flex-wrap sm:flex-nowrap items-center gap-5 shrink-0 shadow-sm">
            <div className="flex items-center gap-3.5">
              <span
                className="w-11 h-11 rounded-xl bg-white flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg viewBox="0 0 24 24" className="w-6 h-6">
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
                  <span className="font-display text-2xl font-extrabold text-[#C5F42D] tabular-nums">
                    4.9
                  </span>
                  <div
                    className="flex items-center gap-0.5"
                    aria-label="4.9 out of 5 stars on Google"
                  >
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="w-4 h-4 fill-[#C5F42D] text-[#C5F42D]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-white/75 mt-0.5 tabular-nums">
                  1,600+ Google &amp; Portal Reviews
                </p>
              </div>
            </div>

            <a
              href={BRAND_CONTACT.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-extrabold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors whitespace-nowrap"
            >
              <span>View on Google</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Review Language Filter Tabs */}
        <div
          className="inline-flex items-center gap-1 p-1 bg-white border border-[#E3E0F3] rounded-xl mb-8"
          role="tablist"
          aria-label="Filter testimonials by language track"
        >
          {(
            [
              { id: 'all', label: 'All Verified Reviews' },
              { id: 'german', label: 'German Track' },
              { id: 'french-general', label: 'French & Multilingual' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-bold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#5B2EEA] text-white'
                    : 'text-[#161032]/75 hover:text-[#161032]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Verified Learner Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E3E0F3] hover:border-[#5B2EEA]/40 transition-colors duration-150 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-[#5B2EEA] text-[#5B2EEA]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#5B2EEA]/30" aria-hidden="true" />
                </div>

                <p className="text-sm sm:text-[15px] text-[#161032]/85 leading-relaxed">
                  “{review.quote}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E3E0F3]">
                <p className="text-xs font-bold text-[#161032] mb-1">
                  Outcome: <span className="font-medium text-[#161032]/80">{review.outcome}</span>
                </p>
                <p className="font-display text-sm font-bold text-[#161032] mt-2">
                  {review.reviewerName}
                </p>
                <p className="text-xs text-[#5B2EEA] font-semibold mt-0.5">
                  {review.courseContext} · {review.timeContext}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
