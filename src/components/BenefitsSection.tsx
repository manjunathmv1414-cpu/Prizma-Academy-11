import { BENEFITS } from '../data/prizmaData';
import { MEDIA_ASSETS } from '../data/mediaAssets';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function BenefitsSection() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="benefits"
      ref={ref}
      aria-labelledby="benefits-heading"
      className={`bg-[#F4F3FA] py-16 sm:py-20 lg:py-24 border-y border-[#E3E0F3] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Lead Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              Real-World Outcomes
            </p>
            <h2
              id="benefits-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              One New Language. Six Doors Wide Open.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#161032]/75 leading-relaxed">
              Fluency compounds—transforming job interviews, university applications, international
              friendships, and the confidence you bring into every conversation.
            </p>

            <div className="mt-7 rounded-2xl overflow-hidden border border-[#E3E0F3] bg-white">
              <img
                src={MEDIA_ASSETS.courseItalianStudy}
                alt="Learner developing international language confidence at a sunlit desk"
                width={760}
                height={567}
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* Right 8 Columns: Editorial 6-Benefit Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BENEFITS.map((benefit, index) => (
              <article
                key={benefit.title}
                className="bg-white rounded-2xl p-7 border border-[#E3E0F3] hover:border-[#5B2EEA]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5B2EEA] font-bold mb-3">
                    <span>{benefit.category}</span>
                    <span className="text-[#161032]/35 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#161032]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#161032]/78 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
