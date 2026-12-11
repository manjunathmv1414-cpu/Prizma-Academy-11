import { useEffect, useRef, useState } from 'react';

export interface HeroScene {
  id: string;
  chapter: string;
  label: string;
  caption: string;
  image: string;
  motionClass: string;
  objectPosition: string;
}

export const HERO_SCENES: HeroScene[] = [
  {
    id: 'scene-german-1on1',
    chapter: '01',
    label: 'Live German Session',
    caption: 'Working professional attending an interactive 1-to-1 German session from a home office desk.',
    image: '/src/assets/images/hero_professional_german_class_1796986980523.jpg',
    motionClass: 'hero-motion-zoom',
    objectPosition: 'center 25%',
  },
  {
    id: 'scene-virtual-dialogue',
    chapter: '02',
    label: 'Virtual Classroom Dialogue',
    caption: 'Real-time speaking practice with an expert trainer and fellow professionals online.',
    image: '/src/assets/images/hero_virtual_conversation_1796986984202.jpg',
    motionClass: 'hero-motion-pan',
    objectPosition: 'center 22%',
  },
  {
    id: 'scene-peer-conversation',
    chapter: '03',
    label: 'Guided Conversation Practice',
    caption: 'Practical conversation exercises built for career mobility, exams, and everyday fluency.',
    image: '/src/assets/images/course_spanish_study_1796986984676.jpg',
    motionClass: 'hero-motion-drift',
    objectPosition: 'center 28%',
  },
];

interface UseHeroVideoOptions {
  videoSrc?: string;
  sceneDurationMs?: number;
}

export function useHeroVideo(options: UseHeroVideoOptions = {}) {
  const { videoSrc, sceneDurationMs = 7000 } = options;
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasNativeVideo, setHasNativeVideo] = useState<boolean>(Boolean(videoSrc));
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);

  // Respect prefers-reduced-motion on initial load
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setIsPlaying(false);
    }
  }, []);

  // Attempt native HTML5 video playback when a real video source is supplied
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) {
      setHasNativeVideo(false);
      return;
    }

    const handleCanPlay = () => setHasNativeVideo(true);
    const handleError = () => setHasNativeVideo(false);

    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('error', handleError);

    if (isPlaying) {
      video.play().catch(() => {
        // Autoplay blocked or file missing; keep cinematic film fallback active
      });
    } else {
      video.pause();
    }

    return () => {
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('error', handleError);
    };
  }, [videoSrc, isPlaying]);

  // Smooth chapter crossfade timer for the cinematic multi-scene hero experience
  useEffect(() => {
    if (!isPlaying || hasNativeVideo) return;

    const tickMs = 80;
    let elapsed = 0;

    const timer = window.setInterval(() => {
      elapsed += tickMs;
      const pct = Math.min(100, (elapsed / sceneDurationMs) * 100);
      setProgress(pct);

      if (elapsed >= sceneDurationMs) {
        elapsed = 0;
        setProgress(0);
        setActiveSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
      }
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, hasNativeVideo, sceneDurationMs, activeSceneIndex]);

  const togglePlayback = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (videoRef.current && hasNativeVideo) {
        if (next) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      }
      return next;
    });
  };

  const selectScene = (index: number) => {
    setActiveSceneIndex(index);
    setProgress(0);
  };

  return {
    videoRef,
    hasNativeVideo,
    isPlaying,
    activeSceneIndex,
    activeScene: HERO_SCENES[activeSceneIndex],
    scenes: HERO_SCENES,
    progress,
    togglePlayback,
    selectScene,
  };
}
