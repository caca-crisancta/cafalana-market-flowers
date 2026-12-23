import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: 'left' | 'center';
  id?: string;
}

export function SectionHeading({ eyebrow, title, text, align = 'left', id }: SectionHeadingProps) {
  const center = align === 'center';
  return (
    <div className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      {eyebrow && <p className="text-xs font-semibold uppercase tracking-[0.22em] text-plum">{eyebrow}</p>}
      <h2 id={id} className={`font-serif text-4xl font-medium leading-tight tracking-tight text-charcoal sm:text-5xl ${eyebrow ? 'mt-3' : ''}`}>
        {title}
      </h2>
      {text && <p className="mt-4 text-base leading-relaxed text-muted">{text}</p>}
    </div>);

}