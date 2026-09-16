import React, { useEffect } from 'react';

let revealObserver: IntersectionObserver | null = null;

const getObserver = (): IntersectionObserver => {
  if (revealObserver) return revealObserver;
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  return revealObserver;
};

const observeAll = () => {
  const observer = getObserver();
  document
    .querySelectorAll<HTMLElement>('.reveal:not(.visible)')
    .forEach((el) => observer.observe(el));
};

export const ScrollReveal: React.FC = () => {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document
        .querySelectorAll<HTMLElement>('.reveal')
        .forEach((el) => el.classList.add('visible'));
      return;
    }

    observeAll();

    const mutationObserver = new MutationObserver(() => observeAll());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
    };
  }, []);

  return null;
};