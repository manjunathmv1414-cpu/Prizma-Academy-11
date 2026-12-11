import { ArrowRight } from 'lucide-react';

interface AnnouncementBarProps {
  onExploreCourses: () => void;
}

export function AnnouncementBar({ onExploreCourses }: AnnouncementBarProps) {
  return (
    <div className="bg-[#14213D] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 sm:h-10 flex items-center justify-between gap-4 text-xs">
        <p className="font-medium tracking-wide text-white/90 truncate">
          <span className="hidden sm:inline">
            ONLINE FOREIGN LANGUAGE COURSES&nbsp;&nbsp;|&nbsp;&nbsp;LIVE TRAINING&nbsp;&nbsp;|&nbsp;&nbsp;FLEXIBLE LEARNING
          </span>
          <span className="sm:hidden">
            ONLINE LANGUAGE COURSES | LIVE TRAINING
          </span>
        </p>
        <button
          type="button"
          onClick={onExploreCourses}
          className="inline-flex items-center gap-1.5 font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] px-3 py-1 rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Explore Courses</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
