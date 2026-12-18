import { ArrowRight, Calendar } from 'lucide-react';
import { MEDIA_DIMENSIONS } from '../data/mediaAssets';
import { COURSES, type LanguageId } from '../data/prizmaData';

interface CourseCategoriesProps {
  onSelectCourse: (languageId: LanguageId) => void;
  onBookDemo: (languageName: string) => void;
}

export function CourseCategories({
  onSelectCourse,
  onBookDemo,
}: CourseCategoriesProps) {
  return (
    <section
      id="courses"
      aria-labelledby="course-discovery-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              Online Language Programmes (A1–C2)
            </p>
            <h2
              id="course-discovery-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              Choose Your Language. Explore Syllabus &amp; Batches.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#161032]/75 max-w-md leading-relaxed">
            Four high-impact global languages taught live from A1 to C2—complete with digital study
            kits, recorded revision, and official exam preparation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {COURSES.map((course) => (
            <article
              key={course.id}
              className="group bg-[#F4F3FA] rounded-2xl overflow-hidden border border-[#E3E0F3] hover:border-[#5B2EEA]/45 hover:shadow-[0_16px_36px_-18px_rgba(91,46,234,0.22)] transition-all duration-200 flex flex-col"
            >
              {/* Photographic Header */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#161032]/10">
                <img
                  src={course.image}
                  alt={course.imageAlt}
                  width={MEDIA_DIMENSIONS.course.width}
                  height={MEDIA_DIMENSIONS.course.height}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161032]/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-4 text-xs font-bold text-[#C5F42D] tracking-wide tabular-nums">
                  {course.levelsCount} Levels · CEFR A1–C2
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <p className="text-xs font-semibold text-[#5B2EEA] mb-1.5">
                    {course.examPrep.join(' · ')}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#161032] group-hover:text-[#5B2EEA] transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#161032]/78 leading-relaxed">
                    {course.shortDescription}
                  </p>
                  <p className="mt-3 text-xs text-[#161032]/65 leading-relaxed">
                    {course.durationPerLevel} · {course.scheduleOptions}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E3E0F3] flex items-center justify-between gap-2">
                  <a
                    href={`/courses/${course.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectCourse(course.id);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#5B2EEA] group-hover:text-[#4A21CC] transition-colors whitespace-nowrap"
                  >
                    <span>{course.ctaLabel}</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150"
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => onBookDemo(course.name)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] px-3 py-1.5 rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    <span>Free Demo</span>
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
