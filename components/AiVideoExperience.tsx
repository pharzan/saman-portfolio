'use client';

import { useEffect, useRef, useState } from 'react';
import PageHeader from '@/components/PageHeader';

const INTRO_SESSION_KEY = 'saman-ai-video-intro-seen';

const videos = [
  {
    title: 'The Pigeon',
    src: '/ai-videos/the-pigeon.mp4',
    poster: '/ai-videos/the-pigeon.jpg',
  },
  {
    title: 'The Applause',
    src: '/ai-videos/the-applause.mp4',
    poster: '/ai-videos/the-applause.jpg',
  },
  {
    title: 'The Caveman',
    src: '/ai-videos/the-caveman.mp4',
    poster: '/ai-videos/the-caveman.jpg',
  },
  {
    title: 'Firestarter',
    src: '/ai-videos/firestarter.mp4',
    poster: '/ai-videos/firestarter.jpg',
  },
];

type IntroPhase = 'checking' | 'playing' | 'leaving' | 'hidden';

export default function AiVideoExperience() {
  const [introPhase, setIntroPhase] = useState<IntroPhase>('checking');
  const [isIntroMuted, setIsIntroMuted] = useState(true);
  const hasCheckedSession = useRef(false);
  const introVideo = useRef<HTMLVideoElement | null>(null);
  const galleryVideos = useRef<Array<HTMLVideoElement | null>>([]);
  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (hasCheckedSession.current) return;
    hasCheckedSession.current = true;

    const hasSeenIntro = sessionStorage.getItem(INTRO_SESSION_KEY) === 'true';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (hasSeenIntro || prefersReducedMotion) {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
      setIntroPhase('hidden');
      return;
    }

    sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    setIntroPhase('playing');
  }, []);

  useEffect(() => {
    if (introPhase !== 'playing') return;
    const video = introVideo.current;
    if (!video) return;

    video.currentTime = 0;
    video.muted = true;
    setIsIntroMuted(true);
    void video.play().catch(() => {
      // The skip control remains available if muted autoplay is blocked.
    });
  }, [introPhase]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    };
  }, []);

  const finishIntro = () => {
    if (transitionTimer.current) clearTimeout(transitionTimer.current);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIntroPhase('hidden');
      return;
    }

    setIntroPhase('leaving');
    transitionTimer.current = setTimeout(() => setIntroPhase('hidden'), 900);
  };

  const toggleIntroSound = () => {
    const video = introVideo.current;
    if (!video) return;

    const nextMutedState = !video.muted;
    video.muted = nextMutedState;
    setIsIntroMuted(nextMutedState);
  };

  const replayIntro = () => {
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    galleryVideos.current.forEach((video) => video?.pause());
    setIntroPhase('playing');
  };

  const handleGalleryPlay = (activeIndex: number) => {
    galleryVideos.current.forEach((video, index) => {
      if (index !== activeIndex) video?.pause();
    });
  };

  const showIntro = introPhase !== 'hidden';

  return (
    <>
      {showIntro && (
        <div className={`ai-intro ${introPhase === 'leaving' ? 'ai-intro-leaving' : ''}`}>
          {introPhase !== 'checking' && (
            <video
              ref={introVideo}
              className="ai-intro-video"
              src="/ai-videos/entrance.mp4"
              autoPlay
              muted={isIntroMuted}
              playsInline
              preload="auto"
              onEnded={finishIntro}
              aria-label="A character falls into a spotlight, stands, and walks away"
            />
          )}
          {introPhase === 'playing' && (
            <button className="intro-sound-button" type="button" onClick={toggleIntroSound}>
              <span aria-hidden="true">{isIntroMuted ? '🔇' : '🔊'}</span>
              {isIntroMuted ? 'Sound on' : 'Sound off'}
            </button>
          )}
          {introPhase !== 'checking' && (
            <button className="skip-intro-button" type="button" onClick={finishIntro}>
              Skip intro
            </button>
          )}
        </div>
      )}

      <div
        className={`ai-gallery-content ${introPhase === 'leaving' || introPhase === 'hidden' ? 'ai-gallery-visible' : ''}`}
        aria-hidden={introPhase === 'checking' || introPhase === 'playing'}
      >
        <div className="container">
          <PageHeader
            title="AI VIDEOS"
            subtitle="PROJECTS"
            icon={{ type: 'text', content: 'AI' }}
            gradient="linear-gradient(135deg, #171329 0%, #8b5cf6 55%, #ff6b9d 100%)"
          />

          <div className="ai-gallery-toolbar">
            <p>Short-form stories created with generative AI.</p>
            <button className="replay-intro-button" type="button" onClick={replayIntro}>
              Replay intro
            </button>
          </div>

          <div className="ai-video-grid">
            {videos.map((video, index) => (
              <article className="ai-video-card" key={video.src}>
                <video
                  ref={(element) => { galleryVideos.current[index] = element; }}
                  className="ai-video-player"
                  src={video.src}
                  poster={video.poster}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => handleGalleryPlay(index)}
                  aria-label={video.title}
                />
                <h2>{video.title}</h2>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
