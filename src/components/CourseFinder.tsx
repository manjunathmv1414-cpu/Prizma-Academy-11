import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  buildWhatsAppUrl,
  saveEnquiryRecord,
  type SavedEnquiry,
} from '../data/prizmaData';

const LANGUAGES = ['German', 'French', 'Spanish', 'Italian'] as const;
const LEVELS = [
  'Beginner',
  'Elementary',
  'Intermediate',
  'Upper Intermediate',
  'Advanced',
  'Not Sure',
] as const;
const GOALS = [
  'Study Abroad',
  'Career Growth',
  'Working Abroad',
  'Professional Development',
  'Personal Interest',
  'Exam Preparation',
] as const;
const MODES = [
  'Focused 1-to-1 Training',
  'Live Virtual Training',
  'Corporate Group Training',
] as const;
const SCHEDULES = ['Morning', 'Afternoon', 'Evening', 'Weekend'] as const;

interface CourseFinderProps {
  preselectedLanguage?: string;
}

export function CourseFinder({ preselectedLanguage }: CourseFinderProps) {
  const [language, setLanguage] = useState<string>(preselectedLanguage || 'German');
  const [level, setLevel] = useState<string>('Beginner');
  const [goal, setGoal] = useState<string>('Career Growth');
  const [mode, setMode] = useState<string>('Focused 1-to-1 Training');
  const [schedule, setSchedule] = useState<string>('Evening');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<SavedEnquiry | null>(null);

  useEffect(() => {
    if (
      preselectedLanguage &&
      LANGUAGES.includes(preselectedLanguage as (typeof LANGUAGES)[number])
    ) {
      setLanguage(preselectedLanguage);
    }
  }, [preselectedLanguage]);

  const recommendedTrack = useMemo(() => {
    const levelToCefr: Record<string, string> = {
      Beginner: 'CEFR A1 Foundation',
      Elementary: 'CEFR A2 Elementary',
      Intermediate: 'CEFR B1 Independent',
      'Upper Intermediate': 'CEFR B2 Professional',
      Advanced: 'CEFR C1–C2 Mastery',
      'Not Sure': 'Complimentary Level Assessment + A1/A2 Placement',
    };

    const goalGuidance: Record<string, string> = {
      'Study Abroad':
        'Structured academic vocabulary, reading comprehension, and external exam preparation.',
      'Career Growth':
        'Workplace communication, interview readiness, and practical business dialogue.',
      'Working Abroad':
        'Everyday relocation fluency paired with professional workplace interaction.',
      'Professional Development':
        'Flexible live sessions built around working-professional schedules.',
      'Personal Interest':
        'Conversational confidence, cultural immersion, and enjoyable guided practice.',
      'Exam Preparation':
        'Focused drills across speaking, listening, reading, and writing with mock practice.',
    };

    return {
      cefr: levelToCefr[level] || 'CEFR A1 Foundation',
      focus: goalGuidance[goal] || goalGuidance['Career Growth'],
    };
  }, [level, goal]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s()-]{8,20}$/.test(trimmedPhone)) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please confirm privacy consent so our team can contact you.');
      return;
    }

    const saved = saveEnquiryRecord({
      source: 'course-finder',
      fullName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      language,
      level,
      goal,
      mode,
      schedule,
    });

    setSubmittedRecord(saved);
  };

  const resetFinder = () => {
    setSubmittedRecord(null);
    setFullName('');
    setPhone('');
    setEmail('');
    setError(null);
  };

  const whatsappSummaryUrl = buildWhatsAppUrl(
    `Hello Prizma Academy, I just completed the Course Finder.\nName: ${
      submittedRecord?.fullName || fullName || 'Prospective Learner'
    }\nLanguage: ${language}\nCurrent Level: ${level}\nGoal: ${goal}\nTraining Mode: ${mode}\nPreferred Schedule: ${schedule}`
  );

  return (
    <section
      id="course-finder"
      aria-labelledby="course-finder-heading"
      className="relative bg-[#F4F3FA] py-14 sm:py-18 lg:py-20 border-b border-[#E3E0F3]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
            Interactive Course Finder
          </p>
          <h2
            id="course-finder-heading"
            className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#161032] tracking-tight leading-tight"
          >
            Tell Us Where You’re Going. We’ll Chart the Fluency Route.
          </h2>
          <p className="mt-3 text-base text-[#161032]/75 leading-relaxed">
            Pick your language, target level, and calendar window—get an instant personalised track
            recommendation and live demo invite.
          </p>
        </div>

        {/* Architectural Two-Column Interactive Estimator Layout */}
        <div className="bg-white rounded-2xl border border-[#E3E0F3] shadow-[0_14px_38px_-16px_rgba(22,16,50,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left 8 Columns: Interactive Selection Controls & Contact Inputs */}
          <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10">
            {submittedRecord ? (
              <div className="py-6 sm:py-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#5B2EEA]/12 text-[#5B2EEA] mb-5">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#161032]">
                  Your Fluency Roadmap Request Is Confirmed
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#161032]/80 leading-relaxed max-w-xl">
                  Thank you, <span className="font-semibold text-[#161032]">{submittedRecord.fullName}</span>.
                  Our academic counsellor will review your <span className="font-semibold">{submittedRecord.language}</span>{' '}
                  preferences and reach out with matching batch timings, demo availability, and study guidance.
                </p>

                <div className="mt-6 p-5 rounded-xl bg-[#F4F3FA] border border-[#E3E0F3] grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                  <div>
                    <span className="text-[#161032]/55 block">Reference ID</span>
                    <span className="font-semibold text-[#161032] tabular-nums">{submittedRecord.id}</span>
                  </div>
                  <div>
                    <span className="text-[#161032]/55 block">Language &amp; Level</span>
                    <span className="font-semibold text-[#161032]">
                      {submittedRecord.language} · {submittedRecord.level}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#161032]/55 block">Training Mode</span>
                    <span className="font-semibold text-[#161032]">{submittedRecord.mode}</span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Connect on WhatsApp Now</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetFinder}
                    className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-[#161032] border border-[#E3E0F3] hover:bg-[#F4F3FA] rounded-lg transition-colors cursor-pointer"
                  >
                    Explore Another Language
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-7">
                {/* 1. Select Your Language */}
                <fieldset>
                  <legend className="text-sm font-bold text-[#161032] mb-3">
                    01. Select Your Language
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {LANGUAGES.map((item) => {
                      const active = language === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setLanguage(item)}
                          aria-pressed={active}
                          className={`px-4 py-3 text-sm font-semibold rounded-lg border transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#161032] text-white border-[#161032]'
                              : 'bg-white text-[#161032] border-[#E3E0F3] hover:border-[#5B2EEA]/50 hover:bg-[#F4F3FA]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 2. Select Your Current Level */}
                <fieldset>
                  <legend className="text-sm font-bold text-[#161032] mb-3">
                    02. Select Your Current Level
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {LEVELS.map((item) => {
                      const active = level === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setLevel(item)}
                          aria-pressed={active}
                          className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#5B2EEA] text-white border-[#5B2EEA] font-semibold'
                              : 'bg-white text-[#161032] border-[#E3E0F3] hover:border-[#5B2EEA]/50 hover:bg-[#F4F3FA]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 3. Learning Goal */}
                <fieldset>
                  <legend className="text-sm font-bold text-[#161032] mb-3">
                    03. What Is Your Learning Goal?
                  </legend>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {GOALS.map((item) => {
                      const active = goal === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setGoal(item)}
                          aria-pressed={active}
                          className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer ${
                            active
                              ? 'bg-[#161032] text-white border-[#161032] font-semibold'
                              : 'bg-white text-[#161032] border-[#E3E0F3] hover:border-[#5B2EEA]/50 hover:bg-[#F4F3FA]'
                          }`}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* 4 & 5. Preferred Mode & Schedule */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <fieldset>
                    <legend className="text-sm font-bold text-[#161032] mb-3">
                      04. Preferred Training Mode
                    </legend>
                    <div className="space-y-2">
                      {MODES.map((item) => {
                        const active = mode === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setMode(item)}
                            aria-pressed={active}
                            className={`w-full text-left px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'bg-[#5B2EEA]/8 text-[#5B2EEA] border-[#5B2EEA] font-semibold'
                                : 'bg-white text-[#161032] border-[#E3E0F3] hover:bg-[#F4F3FA]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <fieldset>
                    <legend className="text-sm font-bold text-[#161032] mb-3">
                      05. Preferred Schedule
                    </legend>
                    <div className="grid grid-cols-2 gap-2.5">
                      {SCHEDULES.map((item) => {
                        const active = schedule === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setSchedule(item)}
                            aria-pressed={active}
                            className={`px-4 py-2.5 text-xs sm:text-sm font-medium rounded-lg border transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'bg-[#5B2EEA]/8 text-[#5B2EEA] border-[#5B2EEA] font-semibold'
                                : 'bg-white text-[#161032] border-[#E3E0F3] hover:bg-[#F4F3FA]'
                            }`}
                          >
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>

                {/* 6. Contact Information */}
                <div className="pt-6 border-t border-[#E3E0F3]">
                  <p className="text-sm font-bold text-[#161032] mb-3.5">
                    06. Contact Information
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="cf-name" className="block text-xs font-medium text-[#161032]/75 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="cf-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-[#F4F3FA]/60 focus:bg-white focus:border-[#5B2EEA] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="cf-phone" className="block text-xs font-medium text-[#161032]/75 mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="cf-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-[#F4F3FA]/60 focus:bg-white focus:border-[#5B2EEA] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="cf-email" className="block text-xs font-medium text-[#161032]/75 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="cf-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-[#F4F3FA]/60 focus:bg-white focus:border-[#5B2EEA] focus:outline-none"
                      />
                    </div>
                  </div>

                  <label className="mt-4 flex items-start gap-2.5 text-xs text-[#161032]/75 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 rounded border-[#E3E0F3] accent-[#5B2EEA]"
                    />
                    <span>
                      I agree to be contacted by Prizma Academy via phone, email, or WhatsApp
                      regarding course guidance and demo scheduling.
                    </span>
                  </label>

                  {error && (
                    <p
                      role="alert"
                      className="mt-3 text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                    >
                      {error}
                    </p>
                  )}

                  <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-bold tracking-wide text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
                    >
                      <span>BOOK FREE DEMO &amp; COUNSELLING</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#161032] border border-[#E3E0F3] hover:bg-[#F4F3FA] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#5B2EEA]" aria-hidden="true" />
                      <span>WhatsApp This Plan</span>
                    </a>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right 4 Columns: Live Programme Summary Panel (Midnight Indigo Contrast) */}
          <aside className="lg:col-span-4 bg-[#161032] text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#C5F42D] tracking-wide">
                Your Personalised Brief
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold mt-2">
                {language} Language Pathway
              </h3>
              <p className="text-xs sm:text-sm text-white/75 mt-2 leading-relaxed">
                {recommendedTrack.focus}
              </p>

              <dl className="mt-7 space-y-4 border-t border-white/15 pt-6 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/65">Recommended Track</dt>
                  <dd className="font-semibold text-right text-[#C5F42D]">
                    {recommendedTrack.cefr}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/65">Learning Goal</dt>
                  <dd className="font-medium text-right">{goal}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/65">Delivery Format</dt>
                  <dd className="font-medium text-right">{mode}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/65">Preferred Timing</dt>
                  <dd className="font-medium text-right">{schedule} Sessions</dd>
                </div>
              </dl>

              <div className="mt-7 pt-6 border-t border-white/15">
                <p className="text-xs font-semibold text-white/90 mb-3">
                  Included with Your Consultation
                </p>
                <ul className="space-y-2.5 text-xs text-white/78">
                  <li>Live demo class walkthrough with trainer interaction</li>
                  <li>CEFR level placement guidance for {language}</li>
                  <li>Batch schedule options matching your {schedule.toLowerCase()} slot</li>
                  <li>Transparent course duration &amp; fee details from our team</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15 flex items-start gap-2.5 text-xs text-white/70">
              <ShieldCheck className="w-4 h-4 text-[#C5F42D] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                No automated estimates or hidden charges. Speak directly with our Bangalore
                academic advisors for accurate course details.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
