import { AboutSection } from '../components/AboutSection';
import { BenefitsSection } from '../components/BenefitsSection';
import { BlogSection } from '../components/BlogSection';
import { CourseCategories } from '../components/CourseCategories';
import { CourseFinder } from '../components/CourseFinder';
import { EnquiryForm } from '../components/EnquiryForm';
import { FAQSection } from '../components/FAQSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { GermanHighlight } from '../components/GermanHighlight';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { HeroVideo } from '../components/HeroVideo';
import { ImportantDistinctionSlides } from '../components/ImportantDistinctionSlides';
import { LanguageLevels } from '../components/LanguageLevels';
import { PreEnrolmentGuideSection } from '../components/PreEnrolmentGuideSection';
import { ProcessSection } from '../components/ProcessSection';
import { StatisticsSection } from '../components/StatisticsSection';
import { SuccessVideosSection } from '../components/SuccessVideosSection';
import { TrainerAuthoritySection } from '../components/TrainerAuthoritySection';
import { TrainingModes } from '../components/TrainingModes';
import type { CEFRCode, LanguageId } from '../data/prizmaData';

interface HomeProps {
  preselectedLanguage?: string;
  onExploreCourses: () => void;
  onSelectCourse: (languageId: LanguageId, level?: CEFRCode) => void;
  onBookDemo: (language?: string, mode?: string) => void;
  onOpenCounselling: () => void;
  onNavigateAbout: () => void;
}

export function Home({
  preselectedLanguage,
  onExploreCourses,
  onSelectCourse,
  onBookDemo,
  onOpenCounselling,
  onNavigateAbout,
}: HomeProps) {
  return (
    <>
      {/* 1. Working-Professional Hero Video Centrepiece + Lead CTAs + Verified Google Reviews */}
      <HeroVideo
        onExploreCourses={onExploreCourses}
        onBookDemo={() => onBookDemo('German')}
        onOpenCounselling={onOpenCounselling}
      />

      {/* 2. Important Distinction Slides (Big & Bold Official Data Clarity Right After Hero) */}
      <ImportantDistinctionSlides />

      {/* 3. Learner Success YouTube Shorts Showcase */}
      <SuccessVideosSection onBookDemo={(lang) => onBookDemo(lang)} />

      {/* 4. Immediate Interactive Course Finder & Free Course Counselling */}
      <CourseFinder preselectedLanguage={preselectedLanguage} />

      {/* 3. Course Discovery Cards (German, French, Spanish, Italian) */}
      <CourseCategories
        onSelectCourse={(lang) => onSelectCourse(lang)}
        onBookDemo={(langName) => onBookDemo(langName)}
      />

      {/* 4. About Prizma Academy (Trust, Mission & Vision Split) */}
      <AboutSection
        onLearnMore={onNavigateAbout}
        onBookDemo={() => onBookDemo('German')}
      />

      {/* 5. Verified Track Record Statistics Band */}
      <StatisticsSection />

      {/* 6. Verified Google Reviews & Learner Stories (Language Filtered) */}
      <GoogleReviewsSection />

      {/* 7. Training Delivery Modes */}
      <TrainingModes
        onSelectMode={(modeTitle) => onBookDemo('German', modeTitle)}
      />

      {/* 8. Complete Pre-Enrolment Clarity & Format Comparison */}
      <PreEnrolmentGuideSection
        onBookDemo={onBookDemo}
        onSelectCourse={onSelectCourse}
      />

      {/* 9. Trainer Credentials, Local Bengaluru SEO & Official Exam Board Backlinks */}
      <TrainerAuthoritySection onBookDemo={(lang) => onBookDemo(lang)} />

      {/* 10. CEFR Language Levels (A1–C2) */}
      <LanguageLevels
        onExploreLevel={(level, lang) => onSelectCourse(lang, level)}
      />

      {/* 11. How It Works (6-Step Numbered Process) */}
      <ProcessSection />

      {/* 12. Flagship German Course Highlight */}
      <GermanHighlight onExploreGerman={(level) => onSelectCourse('german', level)} />

      {/* 13. Ten Official Prizma Academy Features */}
      <FeaturesSection />

      {/* 14. Editorial Benefits Grid */}
      <BenefitsSection />

      {/* 15. Editorial Blog Insights */}
      <BlogSection onBookDemo={() => onBookDemo('German')} />

      {/* 16. Accessible FAQ Accordion */}
      <FAQSection />

      {/* 17. Full Contact & Local Bengaluru Lead-Generation Section */}
      <EnquiryForm />
    </>
  );
}
