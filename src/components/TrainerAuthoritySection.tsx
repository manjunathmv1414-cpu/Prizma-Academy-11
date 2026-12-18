import { ArrowRight, ExternalLink, MapPin, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  BRAND_CONTACT,
  buildWhatsAppUrl,
  OFFICIAL_EXAM_BODIES,
  TRAINER_STANDARDS,
} from '../data/prizmaData';

interface TrainerAuthoritySectionProps {
  onBookDemo: (language?: string) => void;
}

export function TrainerAuthoritySection({ onBookDemo }: TrainerAuthoritySectionProps) {
  const counsellingUrl = buildWhatsAppUrl(
    'Hello Prizma Academy, I would like free course counselling with your faculty team in Bangalore / online.'
  );

  return (
    <section
      id="trainer-credentials"
      aria-labelledby="authority-heading"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E3E0F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Trainer Standards + Local SEO Bengaluru Center */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 7 Columns: Faculty & Teaching Authority */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              Academic Credibility &amp; Faculty Standards
            </p>
            <h2
              id="authority-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              Guided by Specialist Linguists. Benchmarked to European Standards.
            </h2>
            <p className="mt-4 text-base text-[#161032]/78 leading-relaxed max-w-2xl">
              Since 2012, Prizma Academy has built a reputation in Bengaluru and online worldwide for
              structured grammar mastery, phonetic clarity, and patient trainer mentorship rated
              4.9★ across 1,600+ learner reviews.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {TRAINER_STANDARDS.map((item) => (
                <article
                  key={item.number}
                  className="bg-[#F4F3FA] rounded-2xl p-5 sm:p-6 border border-[#E3E0F3]"
                >
                  <span className="font-display text-lg font-extrabold text-[#5B2EEA] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-display text-base font-bold text-[#161032] mt-1.5">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#161032]/78 leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Local SEO Studio Card + Free Counselling Conversion */}
          <aside className="lg:col-span-5 bg-[#161032] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#C5F42D]">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Bengaluru Academic Center &amp; Live Online Studio</span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold mt-2.5">
                Rooted in RK Hegde Nagar, Bengaluru. Trusted Worldwide.
              </h3>

              <address className="not-italic mt-4 text-sm text-white/85 leading-relaxed">
                {BRAND_CONTACT.locationFull}
              </address>

              <div className="mt-5 pt-5 border-t border-white/15">
                <p className="text-xs font-semibold text-[#C5F42D] mb-2">
                  Service Coverage
                </p>
                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {BRAND_CONTACT.serviceAreas.join(' · ')}
                </p>
              </div>

              <div className="mt-5 pt-5 border-t border-white/15 flex items-start gap-2.5 text-xs text-white/80 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#C5F42D] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Not sure whether to start with A1 or A2, or which exam (Goethe, TestDaF, DELF,
                  DELE, CILS) your university requires? Talk directly with an advisor at zero cost.
                </p>
              </div>
            </div>

            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={() => onBookDemo('German')}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-extrabold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors cursor-pointer"
              >
                <span>Book a Free Demo &amp; Level Check</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={counsellingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#C5F42D]" aria-hidden="true" />
                  <span>Free Counselling</span>
                </a>
                <a
                  href={BRAND_CONTACT.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 text-xs font-semibold text-white border border-white/20 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <span>Directions on Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom Row: Authoritative External Exam & Framework References (Relevant Outbound Links) */}
        <div className="mt-14 pt-12 border-t border-[#E3E0F3]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-1.5">
                Official Examination Pathways &amp; Academic References
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#161032]">
                Curriculum Aligned With Internationally Recognised Language Boards
              </h3>
            </div>
            <p className="text-xs text-[#161032]/65 max-w-md">
              We prepare candidates thoroughly for these official independent external certification
              authorities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {OFFICIAL_EXAM_BODIES.map((board) => (
              <a
                key={board.name}
                href={board.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#F4F3FA] hover:bg-white rounded-xl p-5 border border-[#E3E0F3] hover:border-[#5B2EEA]/45 transition-colors flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-[#5B2EEA]">
                    {board.language} · {board.credentials}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-bold text-[#161032] group-hover:text-[#5B2EEA] transition-colors">
                      {board.name}
                    </span>
                    <ExternalLink
                      className="w-3.5 h-3.5 text-[#161032]/45 group-hover:text-[#5B2EEA] shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 text-xs text-[#161032]/75 leading-relaxed">
                    {board.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
