import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { HERO_SCENES, useHeroVideo } from '../hooks/useHeroVideo';
import { HeroContent } from './HeroContent';

interface HeroVideoProps {
  onExploreCourses: () => void;
  onBookDemo: () => void;
  onOpenCounselling: () => void;
}

export function HeroVideo({
  onExploreCourses,
  onBookDemo,
  onOpenCounselling,
}: HeroVideoProps) {
  const {
    videoRef,
    hasNativeVideo,
    isPlaying,
    activeSceneIndex,
    activeScene,
    progress,
    togglePlayback,
    selectScene,
  } = useHeroVideo({
    videoSrc: undefined,
    sceneDurationMs: 7000,
  });

  // Load only the LCP frame on initial paint; mount additional scenes cleanly as needed
  const [activatedScenes, setActivatedScenes] = useState<number[]>([0]);

  useEffect(() => {
    setActivatedScenes((prev) =>
      prev.includes(activeSceneIndex) ? prev : [...prev, activeSceneIndex]
    );
  }, [activeSceneIndex]);

  return (
    <section
      aria-label="Prizma Academy Online Language Learning Hero"
      className="relative w-full overflow-hidden bg-[#161032] min-h-[620px] sm:min-h-[680px] lg:min-h-[740px] flex items-center"
    >
      {/* Background Video & Cinematic Working-Professional Motion Layer */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {hasNativeVideo && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={HERO_SCENES[0].image}
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}

        {!hasNativeVideo &&
          HERO_SCENES.map((scene, idx) => {
            if (!activatedScenes.includes(idx)) return null;
            const isActive = idx === activeSceneIndex;
            const isLcpFrame = idx === 0;
            return (
              <div
                key={scene.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <img
                  src={scene.image}
                  alt={scene.caption}
                  width={1280}
                  height={714}
                  referrerPolicy="no-referrer"
                  loading={isLcpFrame ? 'eager' : 'lazy'}
                  decoding={isLcpFrame ? 'sync' : 'async'}
                  fetchPriority={isLcpFrame ? 'high' : 'low'}
                  style={{ objectPosition: scene.objectPosition }}
                  className={`w-full h-full object-cover ${scene.motionClass} ${
                    !isPlaying ? 'hero-motion-paused' : ''
                  }`}
                />
              </div>
            );
          })}

        {/* Measured Midnight Indigo Gradient Scrim preserving subject clarity on the right & crisp 4.5:1+ text contrast on the left */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#161032]/95 via-[#161032]/78 to-[#161032]/36" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#161032]/90 via-transparent to-[#161032]/30" />
      </div>

      {/* Main Hero Content Layer */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-22">
        <HeroContent
          onExploreCourses={onExploreCourses}
          onBookDemo={onBookDemo}
          onOpenCounselling={onOpenCounselling}
        />

        {/* Quiet Cinematic Reel Controls — Bottom Bar inside Hero */}
        <div className="mt-10 lg:mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
              )}
            </button>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[#C5F42D] tabular-nums">
                {activeScene.chapter} · {activeScene.label}
              </p>
              <p className="text-xs text-white/75 truncate">
                {activeScene.caption}
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-2 shrink-0"
            role="tablist"
            aria-label="Hero showcase scenes"
          >
            {HERO_SCENES.map((scene, idx) => {
              const isActive = idx === activeSceneIndex;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View scene ${scene.chapter}: ${scene.label}`}
                  onClick={() => selectScene(idx)}
                  className="group py-2 px-1 cursor-pointer"
                >
                  <span className="block w-14 sm:w-16 h-1 rounded-full bg-white/25 overflow-hidden">
                    <span
                      className="block h-full bg-[#C5F42D] transition-all duration-100"
                      style={{
                        width: isActive
                          ? `${Math.max(12, progress)}%`
                          : idx < activeSceneIndex
                          ? '100%'
                          : '0%',
                      }}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
