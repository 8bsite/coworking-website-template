'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening <section>, marked data-offscreen while it is off screen. */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [offscreen, setOffscreen] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry) setOffscreen(!entry.isIntersecting); });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} {...props} data-offscreen={offscreen ? '' : undefined} />;
}
