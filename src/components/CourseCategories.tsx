import { ArrowRight } from 'lucide-react';
import { COURSES, type LanguageId } from '../data/prizmaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface CourseCategoriesProps {
  onSelectCourse: (languageId: LanguageId) => void;
}

export function CourseCategories({ onSelectCourse }: CourseCategoriesProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="courses"
      ref={ref}
      aria-labelledby="course-discovery-heading"
      className={`bg-white py-16 sm:py-20 lg:py-24 reveal-section ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#DC2626] tracking-wide mb-2">
              Online Language Programmes
            </p>
            <h2
              id="course-discovery-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#14213D] tracking-tight leading-tight"
            >
              Choose Your Language. Start Your Journey.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1C2430]/75 max-w-md leading-relaxed">
            Explore structured online language programmes designed to support your personal,
            academic, and professional goals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {COURSES.map((course) => (
            <article
              key={course.id}
              className="group bg-[#FFF5F6] rounded-2xl overflow-hidden border border-[#F3DADF] hover:border-[#DC2626]/35 hover:shadow-[0_16px_36px_-18px_rgba(220,38,38,0.16)] transition-all duration-200 flex flex-col"
            >
              {/* Photographic Header */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#14213D]/10">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14213D]/55 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-semibold text-white tracking-wide tabular-nums">
                  {course.levelsCount} Levels · CEFR A1–C2
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#14213D] group-hover:text-[#DC2626] transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#1C2430]/75 leading-relaxed">
                    {course.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F3DADF]">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.id)}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#DC2626] group-hover:text-[#B91C1C] transition-colors cursor-pointer"
                  >
                    <span>{course.ctaLabel}</span>
                    <ArrowRight
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
