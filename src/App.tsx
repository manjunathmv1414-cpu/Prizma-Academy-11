import { useEffect, useState } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { DemoModal } from './components/DemoModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppButton } from './components/WhatsAppButton';
import {
  COURSES,
  type CEFRCode,
  type LanguageId,
  type PageRoute,
} from './data/prizmaData';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Courses } from './pages/Courses';
import { Home } from './pages/Home';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageId>('german');
  const [selectedLevel, setSelectedLevel] = useState<CEFRCode | null>('A1');
  const [finderPreselect, setFinderPreselect] = useState<string>('German');

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoLanguage, setDemoLanguage] = useState('German');
  const [demoMode, setDemoMode] = useState('Focused 1-to-1 Training');

  // Keep document title synchronized with current view for strong SEO & accessibility
  useEffect(() => {
    const courseName =
      COURSES.find((c) => c.id === selectedLanguage)?.name || 'German';

    const titles: Record<PageRoute, string> = {
      home: 'Prizma Academy | Online German, French, Spanish & Italian Courses',
      courses: `${courseName} Language Course Online | Prizma Academy`,
      about: 'About Us | Prizma Academy Online Foreign Language Institute',
      contact: 'Contact Us | Prizma Academy Bangalore & Online Courses',
    };
    document.title = titles[currentPage];
  }, [currentPage, selectedLanguage]);

  const navigateTo = (page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);

    if (sectionId) {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCourse = (languageId: LanguageId, level?: CEFRCode) => {
    const found = COURSES.find((c) => c.id === languageId);
    setSelectedLanguage(languageId);
    if (level) setSelectedLevel(level);
    if (found) setFinderPreselect(found.name);
    navigateTo('courses');
  };

  const handleSelectLevelFromNav = (level: CEFRCode) => {
    setSelectedLevel(level);
    navigateTo('courses');
  };

  const handleOpenCourseFinder = () => {
    navigateTo('home', 'course-finder');
  };

  const handleExploreCourses = () => {
    if (currentPage === 'home') {
      const el = document.getElementById('courses');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigateTo('courses');
    }
  };

  const handleBookDemo = (language = 'German', mode = 'Focused 1-to-1 Training') => {
    setDemoLanguage(language);
    setDemoMode(mode);
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5F6] text-[#1C2430] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#DC2626] focus:text-white focus:font-bold focus:rounded-lg"
      >
        Skip to main content
      </a>

      <AnnouncementBar onExploreCourses={handleExploreCourses} />

      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
        onSelectCourse={(lang) => handleSelectCourse(lang)}
        onSelectLevel={handleSelectLevelFromNav}
        onBookDemo={() => handleBookDemo('German')}
        onOpenCourseFinder={handleOpenCourseFinder}
      />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && (
          <Home
            preselectedLanguage={finderPreselect}
            onExploreCourses={handleExploreCourses}
            onSelectCourse={handleSelectCourse}
            onBookDemo={handleBookDemo}
            onNavigateAbout={() => navigateTo('about')}
          />
        )}

        {currentPage === 'courses' && (
          <Courses
            selectedLanguage={selectedLanguage}
            selectedLevel={selectedLevel}
            onChangeLanguage={(lang) => {
              setSelectedLanguage(lang);
              const found = COURSES.find((c) => c.id === lang);
              if (found) setFinderPreselect(found.name);
            }}
            onChangeLevel={setSelectedLevel}
            onBookDemo={handleBookDemo}
            onBackHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'about' && (
          <About
            onBookDemo={() => handleBookDemo('German')}
            onBackHome={() => navigateTo('home')}
          />
        )}

        {currentPage === 'contact' && (
          <Contact onBackHome={() => navigateTo('home')} />
        )}
      </main>

      <Footer
        onNavigate={navigateTo}
        onSelectCourse={(lang) => handleSelectCourse(lang)}
      />

      <WhatsAppButton />

      <DemoModal
        isOpen={demoModalOpen}
        defaultLanguage={demoLanguage}
        defaultMode={demoMode}
        onClose={() => setDemoModalOpen(false)}
      />
    </div>
  );
}
