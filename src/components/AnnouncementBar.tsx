import { ArrowRight } from 'lucide-react';

interface AnnouncementBarProps {
  onExploreCourses: () => void;
}

export function AnnouncementBar({ onExploreCourses }: AnnouncementBarProps) {
  return (
    <div className="bg-[#161032] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 sm:h-10 flex items-center justify-between gap-4 text-xs">
        <p className="font-medium tracking-wide text-white/90 truncate">
          <span className="hidden sm:inline">
            LIVE ONLINE LANGUAGE STUDIO&nbsp;&nbsp;|&nbsp;&nbsp;GERMAN · FRENCH · SPANISH · ITALIAN&nbsp;&nbsp;|&nbsp;&nbsp;FLEXIBLE SLOTS
          </span>
          <span className="sm:hidden">
            LIVE LANGUAGE STUDIO | GERMAN · FRENCH · SPANISH · ITALIAN
          </span>
        </p>
        <button
          type="button"
          onClick={onExploreCourses}
          className="inline-flex items-center gap-1.5 font-bold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] px-3 py-1 rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Explore Courses</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
