import { type ReactNode } from 'react';

interface SectionKickerProps {
  className?: string;
  children: ReactNode;
}

export function SectionKicker({ className = '', children }: SectionKickerProps) {
  return (
    <p className={`mb-5 text-[0.68rem] tracking-[0.22em] text-[#1C1C1A]/52 uppercase ${className}`}>
      {children}
    </p>
  );
}
