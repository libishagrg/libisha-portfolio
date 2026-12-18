import { useEffect, useRef, useState } from 'react';

/**
 * Adds a gentle fade-in when an element scrolls into view.
 * Usage: const [ref, visible] = useReveal();
 *        <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
 */
export default function useReveal() {
  const ref = useRef(null);
  // Older browsers without IntersectionObserver: just show the content.
  const [visible, setVisible] = useState(() => !('IntersectionObserver' in window));

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // animate only once
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return [ref, visible];
}
