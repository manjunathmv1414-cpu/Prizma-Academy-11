import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/prizmaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export function FAQSection() {
  const { ref, isVisible } = useScrollAnimation();
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      ref={ref}
      aria-labelledby="faq-heading"
      className={`bg-[#F4F3FA] py-16 sm:py-20 lg:py-24 border-y border-[#E3E0F3] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
            Frequently Asked Questions
          </p>
          <h2
            id="faq-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
          >
            Everything You Want to Ask Before Your First Live Class.
          </h2>
        </div>

        <div className="bg-white rounded-2xl border border-[#E3E0F3] divide-y divide-[#E3E0F3]">
          {FAQS.map((faq, index) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            const buttonId = `${faq.id}-button`;

            return (
              <div key={faq.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(faq.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#F4F3FA]/70 transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="text-xs font-bold text-[#5B2EEA] tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold text-[#161032]">
                        {faq.question}
                      </span>
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#161032]/60 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#5B2EEA]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-6 pt-0 sm:pl-14 text-sm sm:text-[15px] text-[#161032]/80 leading-relaxed"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
