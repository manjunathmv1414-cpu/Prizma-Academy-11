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

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  courses: '/courses',
  about: '/about',
  contact: '/contact',
};

function parseRouteFromPathname(pathname: string): {
  page: PageRoute;
  language: LanguageId;
} {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/about') return { page: 'about', language: 'german' };
  if (clean === '/contact') return { page: 'contact', language: 'german' };
  if (clean === '/courses') return { page: 'courses', language: 'german' };
  if (clean.startsWith('/courses/')) {
    const langSlug = clean.replace('/courses/', '') as LanguageId;
    const matched = COURSES.find((c) => c.id === langSlug);
    if (matched) return { page: 'courses', language: matched.id };
    return { page: 'courses', language: 'german' };
  }
  return { page: 'home', language: 'german' };
}

function getPathForState(page: PageRoute, languageId?: LanguageId): string {
  if (page === 'courses') {
    return `/courses/${languageId || 'german'}`;
  }
  return ROUTE_PATHS[page];
}

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRouteFromPathname(window.location.pathname)
      : { page: 'home' as PageRoute, language: 'german' as LanguageId };

  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageId>(
    initialRoute.language
  );
  const [selectedLevel, setSelectedLevel] = useState<CEFRCode | null>('A1');
  const [finderPreselect, setFinderPreselect] = useState<string>(
    COURSES.find((c) => c.id === initialRoute.language)?.name || 'German'
  );

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoLanguage, setDemoLanguage] = useState('German');
  const [demoMode, setDemoMode] = useState('Focused 1-to-1 Training');

  // Sync browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const parsed = parseRouteFromPathname(window.location.pathname);
      setCurrentPage(parsed.page);
      setSelectedLanguage(parsed.language);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronize document title, meta description, OpenGraph, and canonical URL per route
  useEffect(() => {
    const activeCourse =
      COURSES.find((c) => c.id === selectedLanguage) || COURSES[0];

    const metaMap: Record<PageRoute, { title: string; description: string }> = {
      home: {
        title:
          'Prizma Academy | Online German, French, Spanish & Italian Courses (A1–C2)',
        description:
          'Join live online German, French, Spanish & Italian courses (CEFR A1–C2) at Prizma Academy, Bangalore. 1-to-1 & small-batch classes, Goethe/DELF/DELE exam prep, 4.9★ Google Rating. Book a Free Demo.',
      },
      courses: {
        title: activeCourse.seoTitle,
        description: activeCourse.seoDescription,
      },
      about: {
        title:
          'About Prizma Academy | Specialist Foreign Language Institute Since 2012',
        description:
          'Discover Prizma Academy in Dr. Shivaram Karanth Nagar, RK Hegde Nagar, Bengaluru & live online worldwide. Meet our C1–C2 faculty standards, 4.9★ Google Reviews, and structured CEFR learning roadmap.',
      },
      contact: {
        title:
          'Book a Free Demo & Course Counselling | Prizma Academy Bengaluru & Online',
        description:
          'Book your free demo class, get CEFR placement guidance, or message Prizma Academy admissions in Dr. Shivaram Karanth Nagar, Bengaluru on WhatsApp (+91 9538 608 484).',
      },
    };

    const meta = metaMap[currentPage];
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitleEl = document.querySelector('meta[property="og:title"]');
    if (ogTitleEl) ogTitleEl.setAttribute('content', meta.title);

    const ogDescEl = document.querySelector('meta[property="og:description"]');
    if (ogDescEl) ogDescEl.setAttribute('content', meta.description);

    const twitterTitleEl = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitleEl) twitterTitleEl.setAttribute('content', meta.title);

    const twitterDescEl = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescEl) twitterDescEl.setAttribute('content', meta.description);

    const dynamicCanonicalUrl =
      window.location.origin + window.location.pathname;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) canonicalEl.setAttribute('href', dynamicCanonicalUrl);

    const ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) ogUrlEl.setAttribute('content', dynamicCanonicalUrl);
  }, [currentPage, selectedLanguage]);

  const navigateTo = (
    page: PageRoute,
    sectionId?: string,
    languageOverride?: LanguageId
  ) => {
    const targetLang = languageOverride || selectedLanguage;
    const targetPath = getPathForState(page, targetLang);
    const fullTarget = sectionId ? `${targetPath}#${sectionId}` : targetPath;

    if (window.location.pathname + window.location.hash !== fullTarget) {
      window.history.pushState({}, '', fullTarget);
    }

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
    navigateTo('courses', undefined, languageId);
  };

  const handleSelectLevelFromNav = (level: CEFRCode) => {
    setSelectedLevel(level);
    navigateTo('courses', undefined, selectedLanguage);
  };

  const handleOpenCourseFinder = () => {
    navigateTo('home', 'course-finder');
  };

  const handleExploreCourses = () => {
    if (currentPage === 'home') {
      const el = document.getElementById('courses');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigateTo('courses', undefined, selectedLanguage);
    }
  };

  const handleBookDemo = (
    language = 'German',
    mode = 'Focused 1-to-1 Training'
  ) => {
    setDemoLanguage(language);
    setDemoMode(mode);
    setDemoModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F3FA] text-[#161032] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#C5F42D] focus:text-[#161032] focus:font-bold focus:rounded-lg"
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
            onOpenCounselling={handleOpenCourseFinder}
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
              window.history.pushState({}, '', `/courses/${lang}`);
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

      <WhatsAppButton
        onBookDemo={() =>
          handleBookDemo(
            COURSES.find((c) => c.id === selectedLanguage)?.name || 'German'
          )
        }
      />

      <DemoModal
        isOpen={demoModalOpen}
        defaultLanguage={demoLanguage}
        defaultMode={demoMode}
        onClose={() => setDemoModalOpen(false)}
      />
    </div>
  );
}
