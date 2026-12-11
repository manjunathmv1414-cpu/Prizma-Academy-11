import { ArrowLeft } from 'lucide-react';
import { EnquiryForm } from '../components/EnquiryForm';
import { FAQSection } from '../components/FAQSection';

interface ContactPageProps {
  onBackHome: () => void;
}

export function Contact({ onBackHome }: ContactPageProps) {
  return (
    <div>
      <section className="bg-[#14213D] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/70 hover:text-[#FDA4AF] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>
          <p className="text-xs font-semibold text-[#FDA4AF] tracking-wide mb-2">
            Admissions &amp; Academic Support
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-3xl leading-tight">
            Speak With Our Language Counsellors.
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Have questions about German, French, Spanish, or Italian batches, CEFR levels, or
            corporate training? Reach our Bangalore team by phone, email, WhatsApp, or the enquiry
            form below.
          </p>
        </div>
      </section>

      <EnquiryForm />
      <FAQSection />
    </div>
  );
}
