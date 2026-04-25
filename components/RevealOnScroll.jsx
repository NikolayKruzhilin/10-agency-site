'use client';

import { useEffect, useRef } from 'react';

export default function RevealOnScroll({ children, className = '', delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let tid;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          tid = setTimeout(() => el.classList.add('is-visible'), delay);
          obs.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );

    obs.observe(el);
    return () => {
      clearTimeout(tid);
      obs.disconnect();
    };
  }, [delay]);

  return (
    <div ref={ref} className={`reveal-item ${className}`}>
      {children}
    </div>
  );
}
