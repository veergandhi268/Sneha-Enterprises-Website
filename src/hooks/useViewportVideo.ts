import { useEffect, type RefObject } from 'react';

interface UseViewportVideoOptions {
  readonly playbackRate?: number;
  readonly restartOnEnter?: boolean;
  readonly startTime?: number;
  readonly threshold?: number;
  readonly enabled?: boolean;
}

export function useViewportVideo(
  videoRef: RefObject<HTMLVideoElement | null>,
  {
    playbackRate = 1,
    restartOnEnter = false,
    startTime = 0,
    threshold = 0.25,
    enabled = true,
  }: UseViewportVideoOptions = {}
): void {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled) return;

    video.playbackRate = playbackRate;

    const ensureStartOffset = () => {
      if (startTime > 0 && video.currentTime < startTime) {
        try {
          video.currentTime = startTime;
        } catch {
          // Seek before metadata arrives will run on loadedmetadata
        }
      }
      video.playbackRate = playbackRate;
    };

    const handleLoadedMetadata = () => {
      ensureStartOffset();
    };

    const handleEnded = () => {
      if (startTime > 0) {
        try {
          video.currentTime = startTime;
        } catch {
          // Ignore seek errors
        }
        video.playbackRate = playbackRate;
        video.play().catch(() => {});
      }
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('ended', handleEnded);
    ensureStartOffset();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (restartOnEnter || (startTime > 0 && video.currentTime < startTime)) {
              try {
                video.currentTime = startTime;
              } catch {
                // Seek might throw before metadata arrives on slow streams
              }
            }
            video.playbackRate = playbackRate;
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        }
      },
      { threshold }
    );

    observer.observe(video);
    return () => {
      observer.disconnect();
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('ended', handleEnded);
    };
  }, [videoRef, playbackRate, restartOnEnter, startTime, threshold, enabled]);
}
