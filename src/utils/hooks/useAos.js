'use client';

import { useEffect } from 'react';
import 'aos/dist/aos.css';
import './aos-safelist.css';

/**
 * Reliable AOS (Animate On Scroll) observer for Next.js App Router.
 * Uses IntersectionObserver + MutationObserver instead of aos.js's global
 * scroll/readyState listeners so dynamically loaded Suspense/API sections
 * never stay stuck at opacity: 0 in production.
 */
export function useAos(
  containerRef,
  {
    duration = 700,
    easing = 'ease-out-cubic',
    offset = 60,
    delay = 0,
    once = true,
  } = {},
) {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return undefined;
    }

    const root = containerRef?.current || document.body;
    if (!root) return undefined;

    document.body.setAttribute('data-aos-easing', easing);
    document.body.setAttribute('data-aos-duration', String(duration));
    document.body.setAttribute('data-aos-delay', String(delay));

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

    const reveal = (el) => {
      el.classList.add('aos-init', 'aos-animate');
    };

    const getTargets = () => Array.from(root.querySelectorAll('[data-aos]'));

    // Fallback: reveal immediately if reduced motion is enabled or IO is unsupported.
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      getTargets().forEach(reveal);
      return undefined;
    }

    const observed = new WeakSet();

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            if (once) {
              intersectionObserver.unobserve(entry.target);
            }
          } else if (!once) {
            entry.target.classList.remove('aos-animate');
          }
        });
      },
      {
        root: null,
        rootMargin: `0px 0px -${offset}px 0px`,
        threshold: 0,
      },
    );

    const scan = () => {
      const triggerLine = window.innerHeight - offset;
      getTargets().forEach((el) => {
        if (once && el.classList.contains('aos-animate')) {
          return;
        }

        el.classList.add('aos-init');

        const rect = el.getBoundingClientRect();
        // Reveal elements already in or scrolled past the viewport once they have layout height.
        if (rect.height > 0 && rect.top <= triggerLine) {
          reveal(el);
          if (once) {
            intersectionObserver.unobserve(el);
            return;
          }
        }

        if (!observed.has(el)) {
          observed.add(el);
          intersectionObserver.observe(el);
        }
      });
    };

    scan();

    let rafId = null;
    const mutationObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver(() => {
            if (rafId !== null) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(scan);
          })
        : null;

    if (mutationObserver) {
      mutationObserver.observe(root, {
        childList: true,
        subtree: true,
      });
    }

    return () => {
      intersectionObserver.disconnect();
      mutationObserver?.disconnect();
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [containerRef, duration, easing, offset, delay, once]);
}
