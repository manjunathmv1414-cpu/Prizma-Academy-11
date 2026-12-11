import { useState } from 'react';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { BLOG_ARTICLES, BRAND_CONTACT, type BlogArticle } from '../data/prizmaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface BlogSectionProps {
  onBookDemo: () => void;
}

export function BlogSection({ onBookDemo }: BlogSectionProps) {
  const { ref, isVisible } = useScrollAnimation();
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);

  return (
    <section
      id="blog"
      ref={ref}
      aria-labelledby="blog-heading"
      className={`bg-white py-16 sm:py-20 lg:py-24 reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#DC2626] tracking-wide mb-2">
              Insights &amp; Guides
            </p>
            <h2
              id="blog-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#14213D] tracking-tight leading-tight"
            >
              Explore. Learn. Discover More.
            </h2>
          </div>

          <a
            href={BRAND_CONTACT.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#DC2626] hover:text-[#B91C1C] transition-colors whitespace-nowrap"
          >
            <span>Visit Official Blog</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group bg-[#FFF5F6] rounded-2xl overflow-hidden border border-[#F3DADF] hover:border-[#DC2626]/35 transition-colors duration-150 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#14213D]/10">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#DC2626]">
                    {article.category}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#14213D] mt-2 leading-snug group-hover:text-[#DC2626] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#1C2430]/75 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F3DADF]">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DC2626] hover:text-[#B91C1C] transition-colors cursor-pointer"
                  >
                    <span>Read More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Article Overview Drawer / Modal */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#14213D]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#E5E5E5] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] overflow-hidden bg-[#14213D]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article overview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#14213D]/80 text-white hover:bg-[#14213D] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#2A9D8F]">
                {selectedArticle.category} · Prizma Academy Blog
              </p>
              <h3
                id="blog-modal-title"
                className="font-display text-xl sm:text-2xl font-extrabold text-[#14213D] mt-2 leading-snug"
              >
                {selectedArticle.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#1C2430]/80 leading-relaxed">
                {selectedArticle.excerpt}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E5E5E5]">
                <p className="text-xs font-bold text-[#14213D] mb-3">
                  Key Takeaways Covered in This Guide
                </p>
                <ul className="space-y-2.5 text-sm text-[#1C2430]/80">
                  {selectedArticle.summaryPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="text-[#DC2626] font-bold" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E5E5E5] flex flex-col sm:flex-row gap-3">
                <a
                  href={selectedArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#14213D] hover:bg-[#1B2D4F] rounded-lg transition-colors"
                >
                  <span>Read Full Article on prizmaacademy.com</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedArticle(null);
                    onBookDemo();
                  }}
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors cursor-pointer"
                >
                  Book a Demo Class
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
