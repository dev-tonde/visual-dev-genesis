import { useCallback, useEffect, useLayoutEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const HOME_PATHNAME = '/';
const useHashEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

export const getSectionHref = (sectionId: string) => `/#${encodeURIComponent(sectionId)}`;

export const scrollSectionIntoView = (sectionId: string) => {
  const section = document.getElementById(sectionId);

  if (!section) {
    return false;
  }

  section.scrollIntoView({
    behavior: 'instant',
    block: 'start',
  });

  const heading = section.matches('h1, h2, h3') ? section : section.querySelector('h1, h2, h3');
  if (heading instanceof HTMLElement) {
    focusHeading(heading);
  }

  return true;
};

const focusHeading = (heading: HTMLElement) => {
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
};

const scrollToHash = (hash: string) => {
  try {
    scrollSectionIntoView(decodeURIComponent(hash.slice(1)));
  } catch {
    // Ignore malformed hashes.
  }
};

export const focusPageDestination = () => {
  if (window.location.pathname === HOME_PATHNAME && window.location.hash) {
    scrollToHash(window.location.hash);
    return;
  }

  const heading = document.querySelector('h1');
  if (heading) {
    window.scrollTo({ top: 0, behavior: 'instant' });
    focusHeading(heading);
  }
};

export const useSectionNavigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return useCallback(
    (sectionId: string) => {
      const nextHash = `#${encodeURIComponent(sectionId)}`;
      const isHomeRoute = location.pathname === HOME_PATHNAME;

      if (isHomeRoute && location.hash === nextHash && !location.search) {
        scrollSectionIntoView(sectionId);
        return;
      }

      navigate({
        pathname: HOME_PATHNAME,
        hash: nextHash,
      });
    },
    [location.hash, location.pathname, location.search, navigate]
  );
};

export const useSectionHashScroll = () => {
  const location = useLocation();

  useHashEffect(() => {
    if (location.pathname !== HOME_PATHNAME || location.hash === '') {
      return;
    }

    // Run after the home route commits so the section element exists before scrolling.
    scrollToHash(location.hash);

    const main = document.getElementById('main-content');
    const heading = document.activeElement;
    if (!main || !(heading instanceof HTMLElement) || !main.contains(heading)) {
      return;
    }

    // Deferred content above a direct link can move its heading after the initial scroll.
    const observer = new ResizeObserver(() => {
      if (document.activeElement !== heading) {
        return;
      }

      const bounds = heading.getBoundingClientRect();
      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0;
      if (bounds.top < headerBottom || bounds.bottom > window.innerHeight) {
        scrollToHash(location.hash);
      }
    });

    const stopTracking = () => observer.disconnect();
    observer.observe(main);
    window.addEventListener('wheel', stopTracking, { passive: true });
    window.addEventListener('touchstart', stopTracking, { passive: true });
    window.addEventListener('keydown', stopTracking);
    window.addEventListener('pointerdown', stopTracking);

    return () => {
      stopTracking();
      window.removeEventListener('wheel', stopTracking);
      window.removeEventListener('touchstart', stopTracking);
      window.removeEventListener('keydown', stopTracking);
      window.removeEventListener('pointerdown', stopTracking);
    };
  }, [location.hash, location.key, location.pathname]);
};
