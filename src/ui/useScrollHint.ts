/**
 * A row that scrolls sideways (the toolbar, the worlds and the run controls on
 * a phone) fades at the edge where more is hidden, so it is clear there is
 * more to see (usability test, participant 1: "no sign there is a slider").
 */
import { useEffect, useRef } from 'react';

export function useScrollHint<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      // in a right-to-left row scrollLeft runs from 0 down to -max
      const pos = Math.abs(el.scrollLeft);
      el.toggleAttribute('data-more-start', max > 2 && pos > 2);
      el.toggleAttribute('data-more-end', max > 2 && pos < max - 2);
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(update);
    observer?.observe(el);
    for (const child of Array.from(el.children)) observer?.observe(child);
    return () => {
      el.removeEventListener('scroll', update);
      observer?.disconnect();
    };
  }, []);
  return ref;
}
