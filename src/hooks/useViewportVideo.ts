import { useEffect, type RefObject } from 'react';

interface UseViewportVideoOptions {
  readonly playbackRate?: number;
  readonly restartOnEnter?: boolean;
  readonly threshold?: number;
  readonly enabled?: boolean;
}

export function useViewportVideo(
  videoRef: RefObject<HTMLVideoElement | null>,
  {
    playbackRate = 1,
    restartOnEnter = false,
    threshold = 0.25,
    enabled = true,
  }: UseViewportVideoOptions = {}
): void {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled) return;

    video.playbackRate = playbackRate;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (restartOnEnter) {
              try {
                video.currentTime = 0;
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
    };
  }, [videoRef, playbackRate, restartOnEnter, threshold, enabled]);
}
