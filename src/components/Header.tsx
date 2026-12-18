import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ExternalLink, Menu, X } from 'lucide-react';
import { MEDIA_ASSETS, MEDIA_DIMENSIONS } from '../data/mediaAssets';
import {
  BRAND_CONTACT,
  CEFR_LEVELS,
  COURSES,
  TRAINING_MODES,
  type CEFRCode,
  type LanguageId,
  type PageRoute,
} from '../data/prizmaData';
import { MegaMenu, type MegaMenuCategory } from './MegaMenu';
import { Navigation } from './Navigation';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectCourse: (languageId: LanguageId) => void;
  onSelectLevel: (level: CEFRCode) => void;
  onBookDemo: () => void;
  onOpenCourseFinder: () => void;
}

export function Header({
  currentPage,
  onNavigate,
  onSelectCourse,
  onSelectLevel,
  onBookDemo,
  onOpenCourseFinder,
}: HeaderProps) {
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuCategory>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuCategory>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMegaMenu(null);
        setMobileMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMegaMenu(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleToggleMegaMenu = (category: MegaMenuCategory) => {
    setActiveMegaMenu((prev) => (prev === category ? null : category));
  };

  const handleSelectMode = (modeId: string) => {
    onNavigate('home', 'training-modes');
    window.setTimeout(() => {
      const target = document.getElementById(`mode-${modeId}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveMegaMenu(null)}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E3E0F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-6">
        {/* Official Optimized WebP + Transparent PNG Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            setActiveMegaMenu(null);
            setMobileMenuOpen(false);
            onNavigate('home');
          }}
          className="inline-flex items-center text-left whitespace-nowrap shrink-0 cursor-pointer py-1"
          aria-label="Prizma Academy Language House Home"
        >
          <picture>
            <source srcSet={MEDIA_ASSETS.logoWebp} type="image/webp" />
            <img
              src={MEDIA_ASSETS.logo}
              alt="Prizma Academy Language House"
              width={MEDIA_DIMENSIONS.logo.width}
              height={MEDIA_DIMENSIONS.logo.height}
              decoding="async"
              className="h-7 sm:h-9 w-auto object-contain select-none"
            />
          </picture>
        </a>

        {/* Desktop Navigation */}
        <Navigation
          currentPage={currentPage}
          activeMegaMenu={activeMegaMenu}
          onOpenMegaMenu={setActiveMegaMenu}
          onToggleMegaMenu={handleToggleMegaMenu}
          onNavigate={onNavigate}
        />

        {/* Desktop Right-Side Actions */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <a
            href={BRAND_CONTACT.payNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#161032] border border-[#161032]/20 rounded-lg hover:border-[#5B2EEA] hover:text-[#5B2EEA] hover:bg-[#F4F3FA] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>PAY NOW</span>
            <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onBookDemo}
            className="px-5 py-2.5 text-xs font-extrabold tracking-wide text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            BOOK FREE DEMO
          </button>
        </div>

        {/* Tablet & Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookDemo}
            className="hidden sm:inline-flex px-4 py-2 text-xs font-extrabold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            FREE DEMO
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E3E0F3] text-[#161032] hover:bg-[#F4F3FA] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop MegaMenu */}
      <MegaMenu
        activeCategory={activeMegaMenu}
        onClose={() => setActiveMegaMenu(null)}
        onSelectCourse={onSelectCourse}
        onSelectMode={handleSelectMode}
        onSelectLevel={onSelectLevel}
        onOpenCourseFinder={onOpenCourseFinder}
      />

      {/* Mobile Accordion Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-[#E3E0F3] max-h-[calc(100vh-110px)] overflow-y-auto shadow-lg">
          <div className="px-4 py-4 space-y-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate('home');
              }}
              className="block w-full text-left px-3 py-3 text-sm font-semibold text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
            >
              Home
            </a>

            {/* Courses Accordion */}
            <div className="border-t border-[#E3E0F3]/80 pt-1">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'courses' ? null : 'courses'))
                }
                aria-expanded={mobileAccordion === 'courses'}
                className="w-full flex items-center justify-between px-3 py-3 text-sm font-semibold text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
              >
                <span>Courses</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'courses' ? 'rotate-180 text-[#5B2EEA]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'courses' && (
                <div className="pl-4 pr-2 pb-2 space-y-1">
                  {COURSES.map((course) => (
                    <a
                      key={course.id}
                      href={`/courses/${course.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileMenuOpen(false);
                        onSelectCourse(course.id);
                      }}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
                    >
                      <span>{course.name}</span>
                      <span className="text-xs text-[#5B2EEA] font-semibold">
                        6 Levels
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Learning Modes Accordion */}
            <div className="border-t border-[#E3E0F3]/80 pt-1">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'modes' ? null : 'modes'))
                }
                aria-expanded={mobileAccordion === 'modes'}
                className="w-full flex items-center justify-between px-3 py-3 text-sm font-semibold text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
              >
                <span>Learning Modes</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'modes' ? 'rotate-180 text-[#5B2EEA]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'modes' && (
                <div className="pl-4 pr-2 pb-2 space-y-1">
                  {TRAINING_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        handleSelectMode(mode.id);
                      }}
                      className="w-full text-left px-3 py-2.5 text-sm text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
                    >
                      {mode.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Learning Levels Accordion */}
            <div className="border-t border-[#E3E0F3]/80 pt-1">
              <button
                type="button"
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'levels' ? null : 'levels'))
                }
                aria-expanded={mobileAccordion === 'levels'}
                className="w-full flex items-center justify-between px-3 py-3 text-sm font-semibold text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
              >
                <span>Learning Levels</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'levels' ? 'rotate-180 text-[#5B2EEA]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'levels' && (
                <div className="pl-4 pr-2 pb-2 grid grid-cols-2 gap-1.5">
                  {CEFR_LEVELS.map((level) => (
                    <button
                      key={level.code}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onSelectLevel(level.code);
                      }}
                      className="text-left px-3 py-2.5 text-xs font-medium text-[#161032] bg-[#F4F3FA] rounded-lg hover:bg-[#E3E0F3]"
                    >
                      <span className="font-bold text-[#5B2EEA]">{level.code}</span>{' '}
                      {level.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-[#E3E0F3]/80 pt-1 space-y-1">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate('about');
                }}
                className="block w-full text-left px-3 py-3 text-sm font-semibold text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
              >
                About Us
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('home', 'blog');
                }}
                className="w-full text-left px-3 py-3 text-sm font-semibold text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
              >
                Blog
              </button>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  onNavigate('contact');
                }}
                className="block w-full text-left px-3 py-3 text-sm font-semibold text-[#161032] rounded-lg hover:bg-[#F4F3FA]"
              >
                Contact Us
              </a>
            </div>

            <div className="pt-4 mt-2 border-t border-[#E3E0F3] grid grid-cols-2 gap-3">
              <a
                href={BRAND_CONTACT.payNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 text-xs font-semibold text-[#161032] border border-[#161032]/20 rounded-lg"
              >
                <span>PAY NOW</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onBookDemo();
                }}
                className="py-3 text-xs font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg"
              >
                BOOK FREE DEMO
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
