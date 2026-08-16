import { useEffect, useState, type RefObject } from 'react';

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return progress;
}

export function useScrollVideo(videoRef: RefObject<HTMLVideoElement | null>, mapTo = 0.9) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;
    video.preload = 'auto';

    let unlocked = false;
    const unlock = async () => {
      if (unlocked) return;
      try {
        await video.play();
        video.pause();
        unlocked = true;
      } catch {
        /* autoplay policies — seeking still works after user scroll */
      }
    };

    const markReady = () => setReady(true);
    video.addEventListener('loadedmetadata', markReady);
    video.addEventListener('canplay', markReady);
    void unlock();

    let target = 0;
    let raf = 0;
    let lastSet = -1;

    const tick = () => {
      if (video.duration && !video.seeking) {
        const next = target;
        if (Math.abs(next - lastSet) > 0.03) {
          try {
            video.currentTime = next;
            lastSet = next;
          } catch {
            /* ignore mid-load seeks */
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, window.scrollY / max));
      setProgress(p);
      if (video.duration) {
        const vp = Math.min(1, p / mapTo);
        target = vp * Math.max(0, video.duration - 0.05);
      }
      void unlock();
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      video.removeEventListener('loadedmetadata', markReady);
      video.removeEventListener('canplay', markReady);
    };
  }, [videoRef, mapTo]);

  return { progress, ready };
}

export function sectionOpacity(
  progress: number,
  fadeIn: number,
  fullStart: number,
  fullEnd: number,
  fadeOut: number,
) {
  if (progress <= fadeIn || progress >= fadeOut) return 0;
  if (progress < fullStart) return (progress - fadeIn) / Math.max(0.0001, fullStart - fadeIn);
  if (progress > fullEnd) return 1 - (progress - fullEnd) / Math.max(0.0001, fadeOut - fullEnd);
  return 1;
}
