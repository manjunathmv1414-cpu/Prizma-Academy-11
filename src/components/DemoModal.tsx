import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  saveEnquiryRecord,
  type SavedEnquiry,
} from '../data/prizmaData';

interface DemoModalProps {
  isOpen: boolean;
  defaultLanguage?: string;
  defaultMode?: string;
  onClose: () => void;
}

export function DemoModal({
  isOpen,
  defaultLanguage = 'German',
  defaultMode = 'Focused 1-to-1 Training',
  onClose,
}: DemoModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [language, setLanguage] = useState(defaultLanguage);
  const [mode, setMode] = useState(defaultMode);
  const [schedule, setSchedule] = useState('Evening');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<SavedEnquiry | null>(null);

  useEffect(() => {
    setLanguage(defaultLanguage);
  }, [defaultLanguage]);

  useEffect(() => {
    setMode(defaultMode);
  }, [defaultMode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s()-]{8,20}$/.test(phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    const record = saveEnquiryRecord({
      source: 'demo-modal',
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      language,
      level: 'Demo Session',
      mode,
      schedule,
    });
    setSaved(record);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hello Prizma Academy, I would like to book a live demo session for ${language} (${mode}, ${schedule} slot). Name: ${
      saved?.fullName || fullName || 'Prospective Student'
    }`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#14213D]/75 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-heading"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] overflow-y-auto border border-[#E5E5E5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#14213D] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-[#FDA4AF]">Prizma Academy</p>
            <h2 id="demo-modal-heading" className="font-display text-xl font-bold mt-0.5">
              Book a Live Demo Class
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo booking modal"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-7">
          {saved ? (
            <div className="py-4">
              <div className="w-12 h-12 rounded-xl bg-[#2A9D8F]/15 text-[#2A9D8F] flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#14213D]">
                Demo Request Received
              </h3>
              <p className="mt-2.5 text-sm text-[#1C2430]/80 leading-relaxed">
                Thank you, <strong className="text-[#14213D]">{saved.fullName}</strong>. Our
                coordinator will confirm your live {saved.language} demo session ({saved.schedule}{' '}
                preference) shortly.
              </p>
              <p className="mt-2 text-xs text-[#1C2430]/55 tabular-nums">
                Reference: {saved.id}
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#2A9D8F] hover:bg-[#238579] rounded-lg"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSaved(null);
                    onClose();
                  }}
                  className="px-5 py-3 text-sm font-semibold text-[#14213D] border border-[#E5E5E5] rounded-lg hover:bg-[#FFF5F6] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-sm text-[#1C2430]/75 leading-relaxed">
                Experience our live trainer methodology and get personalised CEFR level advice.
              </p>

              <div>
                <label htmlFor="demo-name" className="block text-xs font-semibold text-[#14213D] mb-1">
                  Full Name *
                </label>
                <input
                  id="demo-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E5E5E5] focus:border-[#14213D] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="demo-phone" className="block text-xs font-semibold text-[#14213D] mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="demo-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E5E5E5] focus:border-[#14213D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="demo-email" className="block text-xs font-semibold text-[#14213D] mb-1">
                    Email Address *
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E5E5E5] focus:border-[#14213D] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="demo-lang" className="block text-xs font-semibold text-[#14213D] mb-1">
                    Language
                  </label>
                  <select
                    id="demo-lang"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E5E5E5] bg-white focus:border-[#14213D] focus:outline-none"
                  >
                    <option value="German">German</option>
                    <option value="French">French</option>
                    <option value="Spanish">Spanish</option>
                    <option value="Italian">Italian</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="demo-slot" className="block text-xs font-semibold text-[#14213D] mb-1">
                    Preferred Slot
                  </label>
                  <select
                    id="demo-slot"
                    value={schedule}
                    onChange={(e) => setSchedule(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E5E5E5] bg-white focus:border-[#14213D] focus:outline-none"
                  >
                    <option value="Morning">Morning</option>
                    <option value="Afternoon">Afternoon</option>
                    <option value="Evening">Evening</option>
                    <option value="Weekend">Weekend</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="demo-mode" className="block text-xs font-semibold text-[#14213D] mb-1">
                  Training Mode
                </label>
                <select
                  id="demo-mode"
                  value={mode}
                  onChange={(e) => setMode(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E5E5E5] bg-white focus:border-[#14213D] focus:outline-none"
                >
                  <option value="Focused 1-to-1 Training">Focused 1-to-1 Training</option>
                  <option value="Live Virtual Training">Live Virtual Training</option>
                  <option value="Corporate Group Training">Corporate Group Training</option>
                </select>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors cursor-pointer"
              >
                <span>Schedule My Demo</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
