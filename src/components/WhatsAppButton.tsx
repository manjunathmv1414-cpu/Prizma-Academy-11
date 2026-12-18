import { useEffect, useState } from 'react';
import { Calendar, MessageCircle, Send, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/prizmaData';

interface WhatsAppButtonProps {
  onBookDemo: () => void;
}

const DEFAULT_WELCOME_MESSAGE =
  'Hi Prizma Academy, I am interested in joining your German language course. Please share the course details, fees and upcoming batch timings.';

const WELCOME_DISMISSED_KEY = 'prizma_whatsapp_welcome_dismissed';

export function WhatsAppButton({ onBookDemo }: WhatsAppButtonProps) {
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [draftMessage, setDraftMessage] = useState(DEFAULT_WELCOME_MESSAGE);

  // Trigger WhatsApp Welcome Pop-up automatically 5 seconds after initial page load
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(WELCOME_DISMISSED_KEY) === 'true') {
        return;
      }
    } catch {
      // Proceed smoothly if sessionStorage is restricted
    }

    const timerId = window.setTimeout(() => {
      setWelcomeOpen(true);
    }, 5000);

    return () => window.clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!welcomeOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setWelcomeOpen(false);
        try {
          window.sessionStorage.setItem(WELCOME_DISMISSED_KEY, 'true');
        } catch {
          // Ignore storage errors
        }
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [welcomeOpen]);

  const dismissWelcome = () => {
    setWelcomeOpen(false);
    try {
      window.sessionStorage.setItem(WELCOME_DISMISSED_KEY, 'true');
    } catch {
      // Ignore storage errors
    }
  };

  const welcomeWhatsAppUrl = buildWhatsAppUrl(
    draftMessage.trim() || DEFAULT_WELCOME_MESSAGE
  );

  const quickWhatsAppUrl = buildWhatsAppUrl(DEFAULT_WELCOME_MESSAGE);

  return (
    <>
      {/* 5-Second Auto-Opening WhatsApp Welcome Card */}
      {welcomeOpen && (
        <aside
          role="dialog"
          aria-label="WhatsApp Course Enquiry Welcome"
          className="fixed bottom-16 inset-x-3 md:inset-x-auto md:bottom-20 md:right-5 md:w-[372px] z-50 bg-white rounded-2xl border border-[#E3E0F3] shadow-[0_22px_50px_-12px_rgba(22,16,50,0.42)] overflow-hidden"
        >
          {/* Card Header */}
          <div className="bg-[#161032] text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-8 h-8 rounded-lg bg-[#5B2EEA] text-[#C5F42D] flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-display text-sm font-bold text-white leading-tight truncate">
                  Prizma Academy Admissions
                </p>
                <p className="text-[11px] text-[#C5F42D] font-medium truncate">
                  WhatsApp Course Counselling
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={dismissWelcome}
              aria-label="Close WhatsApp welcome pop-up"
              className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Welcome Prompt & Pre-filled Message Box */}
          <div className="p-4 bg-[#F4F3FA] space-y-3">
            <div className="bg-white rounded-xl p-3 border border-[#E3E0F3] text-xs text-[#161032]/85 leading-relaxed shadow-2xs">
              Hello! Ready to know batch dates, fees, or book a free demo? Send this quick
              message directly to our academic team on WhatsApp:
            </div>

            <div>
              <label
                htmlFor="wa-welcome-message"
                className="block text-[11px] font-bold text-[#161032]/70 mb-1"
              >
                Your WhatsApp Message (editable)
              </label>
              <textarea
                id="wa-welcome-message"
                rows={3}
                value={draftMessage}
                onChange={(e) => setDraftMessage(e.target.value)}
                className="w-full rounded-xl border border-[#E3E0F3] bg-white px-3 py-2 text-xs text-[#161032] leading-relaxed focus:border-[#5B2EEA] focus:outline-none resize-none"
              />
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={welcomeWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={dismissWelcome}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#C5F42D] hover:bg-[#B4E619] text-[#161032] text-xs font-extrabold transition-colors whitespace-nowrap"
              >
                <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Send Welcome Message on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  dismissWelcome();
                  onBookDemo();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-[#E3E0F3] bg-white hover:bg-[#F4F3FA] text-[#161032] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5 text-[#5B2EEA] shrink-0" aria-hidden="true" />
                <span>Prefer a Free Live Demo Class? Book Slot</span>
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Mobile Sticky Bottom Lead-Conversion Bar (<= 15% mobile viewport height) */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#161032]/95 backdrop-blur-md border-t border-white/15 px-3 py-2.5 flex items-center gap-2.5 shadow-[0_-8px_24px_rgba(22,16,50,0.28)]"
        role="region"
        aria-label="Quick mobile conversion actions"
      >
        <button
          type="button"
          onClick={onBookDemo}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#C5F42D] text-[#161032] text-xs font-extrabold whitespace-nowrap cursor-pointer"
        >
          <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Book Free Demo</span>
        </button>

        <button
          type="button"
          onClick={() => setWelcomeOpen((prev) => !prev)}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#5B2EEA] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 shrink-0 text-[#C5F42D]" aria-hidden="true" />
          <span>WhatsApp Us</span>
        </button>
      </div>

      {/* Desktop Floating Dual Action Dock */}
      <div className="hidden md:flex fixed bottom-5 right-5 z-40 items-center gap-2.5">
        <button
          type="button"
          onClick={onBookDemo}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#C5F42D] hover:bg-[#B4E619] text-[#161032] border border-[#161032]/15 shadow-[0_10px_28px_-6px_rgba(22,16,50,0.35)] text-xs font-extrabold whitespace-nowrap transition-transform duration-150 hover:scale-[1.03] cursor-pointer"
        >
          <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Book Free Demo</span>
        </button>

        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Prizma Academy on WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#5B2EEA] hover:bg-[#4A21CC] text-white border border-white/15 shadow-[0_10px_28px_-6px_rgba(22,16,50,0.45)] transition-transform duration-150 hover:scale-[1.03]"
        >
          <MessageCircle className="w-5 h-5 shrink-0 text-[#C5F42D]" aria-hidden="true" />
          <span className="text-xs font-bold tracking-wide whitespace-nowrap">
            WhatsApp Counselling
          </span>
        </a>
      </div>
    </>
  );
}
