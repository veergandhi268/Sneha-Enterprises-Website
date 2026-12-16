import { useEffect } from 'react';

export function useRafScroll(onScroll: (scrollY: number) => void): void {
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        onScroll(window.scrollY);
        ticking = false;
      });
    };

    onScroll(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [onScroll]);
}
