import { useState } from 'react';
import { ArrowRight, ExternalLink, MessageCircle, Play } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/prizmaData';

interface SuccessVideoItem {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  shortUrl: string;
}

const SUCCESS_VIDEOS: SuccessVideoItem[] = [
  {
    id: '6gxjWV3hUwo',
    number: '01',
    label: 'Working Professional Track',
    title: 'Confidence Beyond Textbooks',
    description:
      'See how live speaking drills and flexible slots fit seamlessly around demanding office hours.',
    shortUrl: 'https://youtube.com/shorts/6gxjWV3hUwo',
  },
  {
    id: 'cdN9ieEvWJU',
    number: '02',
    label: 'CEFR Milestone Progress',
    title: 'Turning German Ambitions Real',
    description:
      'From structured A1 fundamentals to natural real-world fluency guided by specialist trainers.',
    shortUrl: 'https://youtube.com/shorts/cdN9ieEvWJU',
  },
  {
    id: 'DUJKNl6rE9E',
    number: '03',
    label: 'Live Batch Mentorship',
    title: 'Focused Guidance That Sticks',
    description:
      'Discover how interactive classes, study kits, and revision recordings keep learners on track.',
    shortUrl: 'https://youtube.com/shorts/DUJKNl6rE9E',
  },
];

interface SuccessVideosSectionProps {
  onBookDemo: (language?: string) => void;
}

export function SuccessVideosSection({ onBookDemo }: SuccessVideosSectionProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  const whatsappUrl = buildWhatsAppUrl(
    'Hi Prizma Academy, I just watched the German learner success stories. Please share details for your next German batch.'
  );

  return (
    <section
      id="learner-success-videos"
      aria-labelledby="success-videos-heading"
      className="bg-[#161032] text-white py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Primary Action */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#C5F42D] tracking-wide mb-2">
              Real Learner Video Stories · YouTube Shorts
            </p>
            <h2
              id="success-videos-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight"
            >
              Professionals Turn German Goals into Success!
            </h2>
            <p className="mt-3 text-base text-white/78 leading-relaxed">
              Watch short stories from learners balancing careers, university targets, and live
              German training with Prizma Academy.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onBookDemo('German')}
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-extrabold text-[#161032] bg-[#C5F42D] hover:bg-[#B4E619] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Book Free German Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-white bg-[#5B2EEA] hover:bg-[#4A21CC] rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#C5F42D]" aria-hidden="true" />
              <span>WhatsApp Admissions</span>
            </a>
          </div>
        </div>

        {/* 3 Stylish Portrait 9:16 Video Showcase Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
          {SUCCESS_VIDEOS.map((video) => {
            const isPlaying = playingId === video.id;
            const thumbFailed = Boolean(failedThumbs[video.id]);

            return (
              <article
                key={video.id}
                className="group bg-[#23194D] rounded-2xl border border-white/12 hover:border-[#C5F42D]/60 transition-colors duration-200 overflow-hidden flex flex-col shadow-[0_20px_42px_-16px_rgba(10,6,28,0.55)]"
              >
                {/* 9:16 Vertical Shorts Stage */}
                <div className="relative aspect-[9/16] w-full bg-gradient-to-br from-[#23194D] via-[#161032] to-[#5B2EEA]/45 overflow-hidden">
                  {isPlaying ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                      title={`${video.title} — Prizma Academy`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPlayingId(video.id)}
                      aria-label={`Play video: ${video.title}`}
                      className="relative w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5F42D]"
                    >
                      {!thumbFailed && (
                        <img
                          src={`https://i.ytimg.com/vi/${video.id}/hq720.jpg`}
                          alt={`${video.title} video thumbnail`}
                          width={720}
                          height={1280}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedThumbs((prev) => ({
                              ...prev,
                              [video.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      )}

                      {/* Contrast Scrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#161032]/92 via-[#161032]/25 to-[#161032]/40" />

                      {/* Top Chapter Number */}
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                        <span className="font-display text-xs font-extrabold text-[#161032] bg-[#C5F42D] px-2.5 py-1 rounded-md tabular-nums">
                          {video.number}
                        </span>
                        <span className="text-[11px] font-semibold text-white/90 bg-[#161032]/75 backdrop-blur-xs px-2.5 py-1 rounded-md">
                          {video.label}
                        </span>
                      </div>

                      {/* Center Crisp Play Button */}
                      <span
                        className="absolute inset-0 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="w-16 h-16 rounded-full bg-[#5B2EEA] group-hover:bg-[#C5F42D] text-white group-hover:text-[#161032] border-2 border-white/30 group-hover:border-[#C5F42D] flex items-center justify-center shadow-[0_12px_30px_rgba(22,16,50,0.65)] transition-all duration-200 group-hover:scale-110">
                          <Play className="w-6 h-6 ml-0.5 fill-current" />
                        </span>
                      </span>

                      {/* Bottom Caption Overlay */}
                      <div className="absolute bottom-0 inset-x-0 p-5">
                        <h3 className="font-display text-lg font-bold text-white leading-snug">
                          {video.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-white/80 leading-relaxed">
                          {video.description}
                        </p>
                      </div>
                    </button>
                  )}
                </div>

                {/* Compact Footer Action Row */}
                <div className="px-5 py-3.5 bg-[#161032]/65 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setPlayingId(video.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C5F42D] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    <span>{isPlaying ? 'Playing Here' : 'Play Video'}</span>
                  </button>

                  <a
                    href={video.shortUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap"
                  >
                    <span>YouTube</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
