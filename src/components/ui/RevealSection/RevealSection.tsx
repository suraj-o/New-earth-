import { type ReactNode, useEffect, useRef } from 'react';

interface RevealSectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export function RevealSection({ id, className = '', children }: RevealSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('!opacity-100', '!translate-y-0');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`opacity-0 translate-y-6 transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 ${className}`}
    >
      {children}
    </section>
  );
}
