import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/prizmaData';

export function WhatsAppButton() {
  const url = buildWhatsAppUrl(
    'Hello Prizma Academy, I would like information about your online foreign language courses and demo classes.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Prizma Academy on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#2A9D8F] hover:bg-[#238579] text-white shadow-[0_10px_28px_-6px_rgba(20,33,61,0.35)] transition-transform duration-150 hover:scale-[1.03]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-bold tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
