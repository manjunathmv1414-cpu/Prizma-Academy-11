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
      className={`bg-[#FFF5F6] py-16 sm:py-20 lg:py-24 border-y border-[#F3DADF] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial Lead Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-xs font-semibold text-[#DC2626] tracking-wide mb-2">
              Real-World Outcomes
            </p>
            <h2
              id="benefits-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#14213D] tracking-tight leading-tight"
            >
              A New Language Can Open New Possibilities.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#1C2430]/75 leading-relaxed">
              Language proficiency goes beyond vocabulary lists—it shapes your international career
              trajectory, university applications, and cross-cultural ease.
            </p>

            <div className="mt-7 rounded-2xl overflow-hidden border border-[#E5E5E5] bg-white">
              <img
                src={MEDIA_ASSETS.courseItalianStudy}
                alt="Learner developing international language confidence at a sunlit desk"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* Right 8 Columns: Editorial 6-Benefit Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {BENEFITS.map((benefit, index) => (
              <article
                key={benefit.title}
                className="bg-white rounded-2xl p-7 border border-[#E5E5E5] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#DC2626] font-semibold mb-3">
                    <span>{benefit.category}</span>
                    <span className="text-[#1C2430]/35 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#14213D]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#1C2430]/78 leading-relaxed">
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
