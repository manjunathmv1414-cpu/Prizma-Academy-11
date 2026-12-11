import { useState } from 'react';
import { ExternalLink, Mail, MapPin, Phone, X } from 'lucide-react';
import {
  BRAND_CONTACT,
  COURSES,
  type LanguageId,
  type PageRoute,
} from '../data/prizmaData';

interface FooterProps {
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onSelectCourse: (languageId: LanguageId) => void;
}

type LegalTopic = 'privacy' | 'refund' | 'terms' | 'sitemap' | null;

const LEGAL_COPY: Record<Exclude<LegalTopic, null>, { title: string; paragraphs: string[] }> = {
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'Prizma Academy collects only the contact and course-preference details you voluntarily provide through our Course Finder, Demo Booking, and Enquiry forms.',
      'Your name, phone number, email address, and selected language preferences are used solely to respond to your academic enquiry, coordinate demo sessions, and provide course guidance. We do not sell or rent learner data to third parties.',
      'To request updates or deletion of your enquiry details, email info@prizmaacademy.com.',
    ],
  },
  refund: {
    title: 'Refund Policy',
    paragraphs: [
      'Before enrolling, prospective learners are encouraged to attend a demo session and speak with our academic team to verify batch schedules and CEFR level placement.',
      'Specific fee, batch transfer, and refund terms are shared transparently in writing during registration and are governed by the official policies published on prizmaacademy.com.',
      'For questions regarding an active enrollment or payment, contact +91 9538 608 484 or info@prizmaacademy.com.',
    ],
  },
  terms: {
    title: 'Terms of Services',
    paragraphs: [
      'All live classes, e-books, audio recordings, and practice sheets provided by Prizma Academy are licensed exclusively for individual enrolled students and may not be redistributed commercially.',
      'Prizma Academy issues an institutional Course Completion Certificate upon meeting attendance and assessment milestones. External certification examinations (Goethe, TestDaF, TELC, DELF, DELE, CILS) are administered independently by their official boards.',
    ],
  },
  sitemap: {
    title: 'Website Sitemap',
    paragraphs: [
      'Primary Pages: Home, Online Language Courses (German, French, Spanish, Italian), About Us, Blog, Contact Us.',
      'Homepage Sections: Hero Showcase, Interactive Course Finder, Language Courses, About Prizma Academy, Track Record Statistics, Training Delivery Modes, CEFR Language Levels (A1–C2), How It Works, German Flagship Highlight, Features, Benefits, Blog, FAQs, and Contact Enquiry.',
    ],
  },
};

export function Footer({ onNavigate, onSelectCourse }: FooterProps) {
  const [legalModal, setLegalModal] = useState<LegalTopic>(null);

  return (
    <footer className="bg-[#14213D] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="lg:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center bg-white rounded-lg px-3.5 py-2 text-left cursor-pointer"
              aria-label="Prizma Academy Language House Home"
            >
              <img
                src="/assets/aistudio/PA_Logo_ff895935.png"
                alt="Prizma Academy Language House"
                className="h-7 w-auto object-contain select-none"
              />
            </button>

            <p className="font-display text-base font-semibold text-white/95">
              Learn a Language. Connect with the World.
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Structured online German, French, Spanish, and Italian courses led by expert
              trainers for students, working professionals, and corporate teams.
            </p>

            {/* Verified Official Social Links */}
            <div className="pt-2 flex items-center gap-4 text-xs font-semibold">
              {BRAND_CONTACT.social.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/80 hover:text-[#FDA4AF] transition-colors"
                >
                  <span>{item.name}</span>
                  <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-[#FDA4AF] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/78">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Courses
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'training-modes')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Learning Modes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'blog')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Courses */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#FDA4AF] mb-4">
              Courses
            </h3>
            <ul className="space-y-2.5 text-sm text-white/78">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course.id)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {course.title} (A1–C2)
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#FDA4AF] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={BRAND_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#2A9D8F] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#2A9D8F] shrink-0" aria-hidden="true" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#2A9D8F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BRAND_CONTACT.locationShort}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright Strip */}
        <div className="mt-12 pt-7 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>© {new Date().getFullYear()} Prizma Academy. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('refund')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Refund Policy
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Services
            </button>
            <button
              type="button"
              onClick={() => setLegalModal('sitemap')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Sitemap
            </button>
          </div>
        </div>
      </div>

      {/* Legal Policy Dialog */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-[#14213D]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="bg-white text-[#1C2430] rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-[#E5E5E5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E5E5E5]">
              <h3 id="legal-modal-title" className="font-display text-xl font-bold text-[#14213D]">
                {LEGAL_COPY[legalModal].title}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close legal dialog"
                className="w-9 h-9 rounded-lg hover:bg-[#FFF5F6] inline-flex items-center justify-center text-[#14213D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm text-[#1C2430]/80 leading-relaxed">
              {LEGAL_COPY[legalModal].paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-[#E5E5E5] flex justify-end">
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="px-5 py-2.5 text-xs font-bold text-white bg-[#14213D] hover:bg-[#1B2D4F] rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
