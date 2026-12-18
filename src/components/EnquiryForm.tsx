import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRAND_CONTACT,
  buildWhatsAppUrl,
  saveEnquiryRecord,
  type SavedEnquiry,
} from '../data/prizmaData';

export function EnquiryForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [language, setLanguage] = useState('German');
  const [level, setLevel] = useState('Beginner');
  const [mode, setMode] = useState('Focused 1-to-1 Training');
  const [schedule, setSchedule] = useState('Evening');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(null);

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
      source: 'contact-form',
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      language,
      level,
      mode,
      schedule,
      message: message.trim(),
    });
    setSubmitted(record);
  };

  const whatsappDirect = buildWhatsAppUrl(
    `Hello Prizma Academy, I would like free course counselling for ${language} (${level}) via ${mode}. Preferred timing: ${schedule}.`
  );

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 Columns: Heading & Official Local SEO Contact Information */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold text-[#5B2EEA] tracking-wide mb-2">
              Free Course Counselling &amp; Admissions Desk
            </p>
            <h2
              id="enquiry-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#161032] tracking-tight leading-tight"
            >
              Book Your Free Demo or Speak With an Advisor Today.
            </h2>
            <p className="mt-4 text-base text-[#161032]/78 leading-relaxed">
              Get immediate answers on upcoming batch dates, CEFR level placement, study materials,
              and transparent fee details from our Dr. Shivaram Karanth Nagar, RK Hegde Nagar,
              Bengaluru counselling desk.
            </p>

            {/* Official Contact Directory */}
            <div className="mt-8 bg-[#F4F3FA] rounded-2xl p-6 sm:p-7 border border-[#E3E0F3] space-y-5">
              <a href={BRAND_CONTACT.phoneHref} className="flex items-start gap-4 group">
                <span className="w-10 h-10 rounded-xl bg-[#5B2EEA] text-[#C5F42D] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-medium text-[#161032]/60 block">
                    Phone &amp; Admissions Helpline
                  </span>
                  <span className="font-display text-base font-bold text-[#161032] group-hover:text-[#5B2EEA] transition-colors tabular-nums">
                    {BRAND_CONTACT.phoneDisplay}
                  </span>
                </div>
              </a>

              <a href={BRAND_CONTACT.emailHref} className="flex items-start gap-4 group">
                <span className="w-10 h-10 rounded-xl bg-[#5B2EEA] text-[#C5F42D] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-medium text-[#161032]/60 block">
                    Email Enquiries
                  </span>
                  <span className="font-display text-base font-bold text-[#161032] group-hover:text-[#5B2EEA] transition-colors">
                    {BRAND_CONTACT.email}
                  </span>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <span className="w-10 h-10 rounded-xl bg-[#5B2EEA] text-[#C5F42D] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-medium text-[#161032]/60 block">
                    Bengaluru Center Address
                  </span>
                  <address className="not-italic font-display text-sm sm:text-base font-bold text-[#161032]">
                    {BRAND_CONTACT.locationFull}
                  </address>
                  <a
                    href={BRAND_CONTACT.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#5B2EEA] hover:underline mt-1.5"
                  >
                    <span>Open in Google Maps &amp; Reviews</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E3E0F3]">
                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Instant WhatsApp Counselling</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Validated Lead Form */}
          <div className="lg:col-span-7 bg-[#F4F3FA] rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#E3E0F3]">
            {submitted ? (
              <div className="py-8">
                <div className="w-12 h-12 rounded-xl bg-[#5B2EEA]/15 text-[#5B2EEA] flex items-center justify-center mb-5">
                  <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-bold text-[#161032]">
                  Enquiry Sent Successfully
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#161032]/80 leading-relaxed">
                  Thank you, <strong className="text-[#161032]">{submitted.fullName}</strong>. We
                  have received your counselling request for{' '}
                  <strong className="text-[#161032]">
                    {submitted.language} ({submitted.level})
                  </strong>{' '}
                  and our team will contact you shortly.
                </p>
                <p className="mt-3 text-xs text-[#161032]/60 tabular-nums">
                  Enquiry Reference: {submitted.id}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-extrabold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setFullName('');
                      setPhone('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="px-5 py-3 text-sm font-semibold text-[#161032] bg-white border border-[#E3E0F3] rounded-lg hover:bg-[#F4F3FA] cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="block text-xs font-semibold text-[#161032] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-white focus:border-[#5B2EEA] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="block text-xs font-semibold text-[#161032] mb-1.5"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-white focus:border-[#5B2EEA] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-email"
                    className="block text-xs font-semibold text-[#161032] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enq-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-white focus:border-[#5B2EEA] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enq-course"
                      className="block text-xs font-semibold text-[#161032] mb-1.5"
                    >
                      Course Selection
                    </label>
                    <select
                      id="enq-course"
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-white focus:border-[#5B2EEA] focus:outline-none"
                    >
                      <option value="German">German</option>
                      <option value="French">French</option>
                      <option value="Spanish">Spanish</option>
                      <option value="Italian">Italian</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-level"
                      className="block text-xs font-semibold text-[#161032] mb-1.5"
                    >
                      Current Language Level
                    </label>
                    <select
                      id="enq-level"
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-white focus:border-[#5B2EEA] focus:outline-none"
                    >
                      <option value="Beginner">Beginner (A1)</option>
                      <option value="Elementary">Elementary (A2)</option>
                      <option value="Intermediate">Intermediate (B1)</option>
                      <option value="Upper Intermediate">Upper Intermediate (B2)</option>
                      <option value="Advanced">Advanced (C1 / C2)</option>
                      <option value="Not Sure">Not Sure</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enq-mode"
                      className="block text-xs font-semibold text-[#161032] mb-1.5"
                    >
                      Preferred Training Mode
                    </label>
                    <select
                      id="enq-mode"
                      value={mode}
                      onChange={(e) => setMode(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-white focus:border-[#5B2EEA] focus:outline-none"
                    >
                      <option value="Focused 1-to-1 Training">Focused 1-to-1 Training</option>
                      <option value="Live Virtual Training">Live Virtual Training</option>
                      <option value="Corporate Group Training">Corporate Group Training</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-timing"
                      className="block text-xs font-semibold text-[#161032] mb-1.5"
                    >
                      Preferred Timing
                    </label>
                    <select
                      id="enq-timing"
                      value={schedule}
                      onChange={(e) => setSchedule(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-white focus:border-[#5B2EEA] focus:outline-none"
                    >
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                      <option value="Weekend">Weekend</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-message"
                    className="block text-xs font-semibold text-[#161032] mb-1.5"
                  >
                    Message (Optional)
                  </label>
                  <textarea
                    id="enq-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your learning goal, target exam, or preferred start month..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E0F3] bg-white focus:border-[#5B2EEA] focus:outline-none resize-y"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-bold tracking-wide text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors cursor-pointer"
                >
                  <span>REQUEST FREE COUNSELLING</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
