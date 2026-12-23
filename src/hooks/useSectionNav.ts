import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToSection(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  return true;
}

/** Navigates to a route or an in-page section (e.g. "/#katalog"), scrolling smoothly when already on the page. */
export function useSectionNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return useCallback(
    (to: string) => {
      const [rawPath, hash] = to.split('#');
      const path = rawPath || '/';
      if (hash && location.pathname === path) {
        scrollToSection(hash);
        window.history.replaceState(null, '', `${path}#${hash}`);
        return;
      }
      navigate(to);
      if (!hash) window.scrollTo({ top: 0 });
    },
    [navigate, location.pathname]
  );
}