import { ChevronDown } from 'lucide-react';
import type { PageRoute } from '../data/prizmaData';
import type { MegaMenuCategory } from './MegaMenu';

interface NavigationProps {
  currentPage: PageRoute;
  activeMegaMenu: MegaMenuCategory;
  onOpenMegaMenu: (category: MegaMenuCategory) => void;
  onToggleMegaMenu: (category: MegaMenuCategory) => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Navigation({
  currentPage,
  activeMegaMenu,
  onOpenMegaMenu,
  onToggleMegaMenu,
  onNavigate,
}: NavigationProps) {
  const linkBase =
    'inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer';

  return (
    <nav className="hidden xl:flex items-center gap-6" aria-label="Main navigation">
      <button
        type="button"
        onClick={() => {
          onOpenMegaMenu(null);
          onNavigate('home');
        }}
        className={`${linkBase} ${
          currentPage === 'home' && !activeMegaMenu
            ? 'text-[#14213D] font-semibold'
            : 'text-[#1C2430]/80 hover:text-[#14213D]'
        }`}
      >
        Home
      </button>

      <button
        type="button"
        onMouseEnter={() => onOpenMegaMenu('courses')}
        onClick={() => onToggleMegaMenu('courses')}
        aria-expanded={activeMegaMenu === 'courses'}
        className={`${linkBase} ${
          activeMegaMenu === 'courses' || currentPage === 'courses'
            ? 'text-[#DC2626] font-semibold'
            : 'text-[#1C2430]/80 hover:text-[#14213D]'
        }`}
      >
        <span>Courses</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${
            activeMegaMenu === 'courses' ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        onMouseEnter={() => onOpenMegaMenu('modes')}
        onClick={() => onToggleMegaMenu('modes')}
        aria-expanded={activeMegaMenu === 'modes'}
        className={`${linkBase} ${
          activeMegaMenu === 'modes'
            ? 'text-[#DC2626] font-semibold'
            : 'text-[#1C2430]/80 hover:text-[#14213D]'
        }`}
      >
        <span>Learning Modes</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${
            activeMegaMenu === 'modes' ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        onMouseEnter={() => onOpenMegaMenu('levels')}
        onClick={() => onToggleMegaMenu('levels')}
        aria-expanded={activeMegaMenu === 'levels'}
        className={`${linkBase} ${
          activeMegaMenu === 'levels'
            ? 'text-[#DC2626] font-semibold'
            : 'text-[#1C2430]/80 hover:text-[#14213D]'
        }`}
      >
        <span>Learning Levels</span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-150 ${
            activeMegaMenu === 'levels' ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <button
        type="button"
        onClick={() => {
          onOpenMegaMenu(null);
          onNavigate('about');
        }}
        className={`${linkBase} ${
          currentPage === 'about'
            ? 'text-[#14213D] font-semibold'
            : 'text-[#1C2430]/80 hover:text-[#14213D]'
        }`}
      >
        About Us
      </button>

      <button
        type="button"
        onClick={() => {
          onOpenMegaMenu(null);
          onNavigate('home', 'blog');
        }}
        className={`${linkBase} text-[#1C2430]/80 hover:text-[#14213D]`}
      >
        Blog
      </button>

      <button
        type="button"
        onClick={() => {
          onOpenMegaMenu(null);
          onNavigate('contact');
        }}
        className={`${linkBase} ${
          currentPage === 'contact'
            ? 'text-[#14213D] font-semibold'
            : 'text-[#1C2430]/80 hover:text-[#14213D]'
        }`}
      >
        Contact Us
      </button>
    </nav>
  );
}
