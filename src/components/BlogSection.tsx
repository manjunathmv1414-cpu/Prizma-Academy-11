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
            <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              Insights &amp; Guides
            </p>
            <h2
              id="blog-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              Read Sharp. Learn Faster. Plan Smarter.
            </h2>
          </div>

          <a
            href={BRAND_CONTACT.blogUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#5B2EEA] hover:text-[#4A21CC] transition-colors whitespace-nowrap"
          >
            <span>Visit Official Blog</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="group bg-[#F4F3FA] rounded-2xl overflow-hidden border border-[#E3E0F3] hover:border-[#5B2EEA]/40 transition-colors duration-150 flex flex-col"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#161032]/10">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  width={760}
                  height={567}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs font-bold text-[#5B2EEA]">
                    {article.category} · {article.readTime}
                  </p>
                  <h3 className="font-display text-base font-bold text-[#161032] mt-2 leading-snug group-hover:text-[#5B2EEA] transition-colors">
                    {article.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#161032]/75 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E3E0F3]">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B2EEA] hover:text-[#4A21CC] transition-colors cursor-pointer"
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
          className="fixed inset-0 z-50 bg-[#161032]/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-[#E3E0F3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] overflow-hidden bg-[#161032]">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.imageAlt}
                width={760}
                height={567}
                referrerPolicy="no-referrer"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article overview"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#161032]/85 text-white hover:bg-[#161032] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <p className="text-xs font-bold text-[#5B2EEA]">
                {selectedArticle.category} · Prizma Academy Blog
              </p>
              <h3
                id="blog-modal-title"
                className="font-display text-xl sm:text-2xl font-extrabold text-[#161032] mt-2 leading-snug"
              >
                {selectedArticle.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#161032]/80 leading-relaxed">
                {selectedArticle.excerpt}
              </p>

              <div className="mt-6 pt-5 border-t border-[#E3E0F3]">
                <p className="text-xs font-bold text-[#161032] mb-3">
                  Key Takeaways Covered in This Guide
                </p>
                <ul className="space-y-2.5 text-sm text-[#161032]/80">
                  {selectedArticle.summaryPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="text-[#5B2EEA] font-bold" aria-hidden="true">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#E3E0F3] flex flex-col sm:flex-row gap-3">
                <a
                  href={selectedArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#161032] hover:bg-[#23194D] rounded-lg transition-colors"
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
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors cursor-pointer"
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
