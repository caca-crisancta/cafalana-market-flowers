import React from 'react';

interface LogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

export function Logo({ tone = 'dark', size = 'md' }: LogoProps) {
  const main = tone === 'dark' ? 'text-plum' : 'text-white';
  const sub = tone === 'dark' ? 'text-muted' : 'text-white/80';
  return (
    <span className="inline-flex flex-col leading-none">
      <span className={`font-serif font-semibold tracking-tight ${main} ${size === 'md' ? 'text-[28px]' : 'text-[22px]'}`}>Cafalana</span>
      <span className={`mt-0.5 font-sans font-medium uppercase tracking-[0.28em] ${sub} ${size === 'md' ? 'text-[9.5px]' : 'text-[8px]'}`}>Market Flowers</span>
    </span>);

}