import { AboutSection } from '../components/AboutSection';
import { BenefitsSection } from '../components/BenefitsSection';
import { BlogSection } from '../components/BlogSection';
import { CourseCategories } from '../components/CourseCategories';
import { CourseFinder } from '../components/CourseFinder';
import { EnquiryForm } from '../components/EnquiryForm';
import { FAQSection } from '../components/FAQSection';
import { FeaturesSection } from '../components/FeaturesSection';
import { GermanHighlight } from '../components/GermanHighlight';
import { HeroVideo } from '../components/HeroVideo';
import { LanguageLevels } from '../components/LanguageLevels';
import { ProcessSection } from '../components/ProcessSection';
import { StatisticsSection } from '../components/StatisticsSection';
import { TrainingModes } from '../components/TrainingModes';
import type { CEFRCode, LanguageId } from '../data/prizmaData';

interface HomeProps {
  preselectedLanguage?: string;
  onExploreCourses: () => void;
  onSelectCourse: (languageId: LanguageId, level?: CEFRCode) => void;
  onBookDemo: (language?: string, mode?: string) => void;
  onNavigateAbout: () => void;
}

export function Home({
  preselectedLanguage,
  onExploreCourses,
  onSelectCourse,
  onBookDemo,
  onNavigateAbout,
}: HomeProps) {
  return (
    <>
      {/* 1. Full-Width Working-Professional Hero Video Centrepiece */}
      <HeroVideo
        onExploreCourses={onExploreCourses}
        onBookDemo={() => onBookDemo('German')}
      />

      {/* 2. Immediate Interactive Course Finder (Direct Journey from Hero to Enquiry) */}
      <CourseFinder preselectedLanguage={preselectedLanguage} />

      {/* 3. Course Discovery Cards (German, French, Spanish, Italian) */}
      <CourseCategories onSelectCourse={(lang) => onSelectCourse(lang)} />

      {/* 4. About Prizma Academy (Trust, Mission & Vision Split) */}
      <AboutSection
        onLearnMore={onNavigateAbout}
        onBookDemo={() => onBookDemo('German')}
      />

      {/* 5. Verified Track Record Statistics Band */}
      <StatisticsSection />

      {/* 6. Training Delivery Modes */}
      <TrainingModes onSelectMode={(modeTitle) => onBookDemo('German', modeTitle)} />

      {/* 7. CEFR Language Levels (A1–C2) */}
      <LanguageLevels
        onExploreLevel={(level, lang) => onSelectCourse(lang, level)}
      />

      {/* 8. How It Works (6-Step Numbered Process) */}
      <ProcessSection />

      {/* 9. Flagship German Course Highlight */}
      <GermanHighlight onExploreGerman={(level) => onSelectCourse('german', level)} />

      {/* 10. Ten Official Prizma Academy Features */}
      <FeaturesSection />

      {/* 11. Editorial Benefits Grid */}
      <BenefitsSection />

      {/* 12. Editorial Blog Insights */}
      <BlogSection onBookDemo={() => onBookDemo('German')} />

      {/* 13. Accessible FAQ Accordion */}
      <FAQSection />

      {/* 14. Full Contact Lead-Generation Section */}
      <EnquiryForm />
    </>
  );
}
