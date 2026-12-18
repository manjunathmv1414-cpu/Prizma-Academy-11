import { useState } from 'react';
import { ArrowRight, ExternalLink, MessageCircle, Play } from 'lucide-react';
import { MEDIA_ASSETS, MEDIA_DIMENSIONS } from '../data/mediaAssets';
import { buildWhatsAppUrl } from '../data/prizmaData';

interface SuccessVideoItem {
  id: string;
  number: string;
  studentName: string;
  label: string;
  title: string;
  description: string;
  poster: string;
  shortUrl: string;
}

const SUCCESS_VIDEOS: SuccessVideoItem[] = [
  {
    id: '6gxjWV3hUwo',
    number: '01',
    studentName: 'Harshith',
    label: 'German A1 Graduate',
    title: 'Harshith — German A1 Story',
    description:
      'Completed German A1 with live speaking drills, structured worksheets, and trainer mentorship.',
    poster: MEDIA_ASSETS.shortHarshithThumb,
    shortUrl: 'https://youtube.com/shorts/6gxjWV3hUwo',
  },
  {
    id: 'cdN9ieEvWJU',
    number: '02',
    studentName: 'Monika',
    label: 'German A1 Graduate',
    title: 'Monika — German A1 Story',
    description:
      'From foundational grammar to speaking confidence through interactive live sessions.',
    poster: MEDIA_ASSETS.shortMonikaThumb,
    shortUrl: 'https://youtube.com/shorts/cdN9ieEvWJU',
  },
  {
    id: 'DUJKNl6rE9E',
    number: '03',
    studentName: 'Anubhuthi',
    label: 'German A1 Graduate',
    title: 'Anubhuthi — German A1 Story',
    description:
      'Built practical German skills with flexible live classes and supportive revision resources.',
    poster: MEDIA_ASSETS.shortAnubhuthiThumb,
    shortUrl: 'https://youtube.com/shorts/DUJKNl6rE9E',
  },
];

interface SuccessVideosSectionProps {
  onBookDemo: (language?: string) => void;
}

export function SuccessVideosSection({ onBookDemo }: SuccessVideosSectionProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);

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

        {/* 3 Clean Portrait 9:16 Video Showcase Cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
          {SUCCESS_VIDEOS.map((video) => {
            const isPlaying = playingId === video.id;

            return (
              <article
                key={video.id}
                className="group bg-[#23194D] rounded-2xl border border-white/15 hover:border-[#C5F42D]/65 transition-colors duration-200 overflow-hidden flex flex-col shadow-[0_20px_42px_-16px_rgba(10,6,28,0.55)]"
              >
                {/* Unobstructed 9:16 Vertical Branded Poster Stage */}
                <div className="relative aspect-[9/16] w-full bg-[#161032] overflow-hidden">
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
                      className="relative block w-full h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C5F42D]"
                    >
                      <img
                        src={video.poster}
                        alt={`${video.studentName} successfully completed A1 German course at Prizma Academy`}
                        width={MEDIA_DIMENSIONS.shortPoster.width}
                        height={MEDIA_DIMENSIONS.shortPoster.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                      />

                      {/* Subtle Hover Scrim + Clean Play Button (Never blocks face or student banner) */}
                      <span
                        className="absolute inset-0 bg-[#161032]/0 group-hover:bg-[#161032]/18 transition-colors duration-200 flex items-center justify-center"
                        aria-hidden="true"
                      >
                        <span className="w-14 h-14 rounded-full bg-[#5B2EEA]/92 group-hover:bg-[#C5F42D] text-white group-hover:text-[#161032] border-2 border-white/80 group-hover:border-[#161032] flex items-center justify-center shadow-[0_10px_28px_rgba(22,16,50,0.5)] transition-all duration-200 opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100">
                          <Play className="w-6 h-6 ml-0.5 fill-current" />
                        </span>
                      </span>
                    </button>
                  )}
                </div>

                {/* Clean Caption & Action Strip Below Poster */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-[#23194D] border-t border-white/10">
                  <div>
                    <p className="text-[11px] font-bold text-[#C5F42D] tabular-nums">
                      {video.number} · {video.label}
                    </p>
                    <h3 className="font-display text-base font-bold text-white mt-1 leading-snug">
                      {video.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-white/75 leading-relaxed">
                      {video.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-white/12 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setPlayingId(video.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#C5F42D] hover:bg-[#B4E619] text-[#161032] text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>{isPlaying ? 'Playing Now' : 'Watch Video'}</span>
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
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
