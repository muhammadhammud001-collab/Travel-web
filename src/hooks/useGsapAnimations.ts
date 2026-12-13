import { useLayoutEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let gsapRegistered = false;

export function ensureGsapRegistered(): void {
  if (typeof window === 'undefined' || gsapRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsapRegistered = true;
}

export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  ensureGsapRegistered();
  ScrollTrigger.refresh();
}

/**
 * Orchestrates GSAP entrance timelines, scroll-triggered reveals, staggered grids,
 * and subtle parallax media inside a page container.
 *
 * Uses gsap.matchMedia() so reduced-motion users receive immediate static states,
 * ScrollTrigger onEnter callbacks so mobile/fast-scroll elements never stall at
 * opacity: 0, and gsap.context() for leak-free cleanup on SPA route transitions.
 */
export function useGsapPageAnimations(
  containerRef: RefObject<HTMLElement | null>,
  dependencyKey?: string,
): void {
  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    const container = containerRef.current;
    if (!container) return;

    ensureGsapRegistered();

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero entrance choreography
        const heroBadge = container.querySelector('[data-gsap="hero-badge"]');
        const heroLines = container.querySelectorAll('[data-gsap="hero-line"]');
        const heroSub = container.querySelector('[data-gsap="hero-sub"]');
        const heroCta = container.querySelector('[data-gsap="hero-cta"]');

        if (heroBadge || heroLines.length > 0 || heroSub || heroCta) {
          const tl = gsap.timeline({
            defaults: { ease: 'power3.out', duration: 0.75 },
          });

          if (heroBadge) {
            tl.fromTo(
              heroBadge,
              { y: 16, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, clearProps: 'transform,opacity' },
              0.04,
            );
          }

          if (heroLines.length > 0) {
            tl.fromTo(
              heroLines,
              { y: 28, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                stagger: 0.09,
                duration: 0.8,
                clearProps: 'transform,opacity',
              },
              heroBadge ? 0.14 : 0.05,
            );
          }

          if (heroSub) {
            tl.fromTo(
              heroSub,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' },
              0.38,
            );
          }

          if (heroCta) {
            tl.fromTo(
              heroCta,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform,opacity' },
              0.45,
            );
          }
        }

        // 2. Scroll-triggered section reveals (never stalls hidden offscreen on mobile)
        const revealEls = gsap.utils.toArray<HTMLElement>(
          container.querySelectorAll('[data-gsap="reveal"]'),
        );
        revealEls.forEach((el) => {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 94%',
            once: true,
            onEnter: () => {
              gsap.fromTo(
                el,
                { y: 26, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.7,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
              );
            },
          });
        });

        // 3. Staggered card / media groups
        const staggerGroups = gsap.utils.toArray<HTMLElement>(
          container.querySelectorAll('[data-gsap="stagger-group"]'),
        );
        staggerGroups.forEach((group) => {
          const items = group.querySelectorAll<HTMLElement>('[data-gsap="stagger-item"]');
          if (items.length === 0) return;

          ScrollTrigger.create({
            trigger: group,
            start: 'top 92%',
            once: true,
            onEnter: () => {
              gsap.fromTo(
                items,
                { y: 28, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  stagger: 0.075,
                  ease: 'power3.out',
                  clearProps: 'transform,opacity',
                },
              );
            },
          });
        });

        // 4. Subtle editorial scroll parallax on full-bleed media
        const isDesktop = window.innerWidth >= 768;
        const parallaxEls = gsap.utils.toArray<HTMLElement>(
          container.querySelectorAll('[data-gsap="parallax"]'),
        );
        parallaxEls.forEach((el) => {
          const triggerEl = el.parentElement ?? el;
          const shift = isDesktop ? 5 : 2.5;
          const scale = isDesktop ? 1.08 : 1.04;
          gsap.fromTo(
            el,
            { yPercent: -shift, scale },
            {
              yPercent: shift,
              scale,
              ease: 'none',
              scrollTrigger: {
                trigger: triggerEl,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        });
      }, container);

      return () => {
        ctx.revert();
      };
    });

    // Ensure ScrollTrigger calculates positions accurately after fonts/images settle
    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    return () => {
      window.clearTimeout(refreshId);
      mm.revert();
    };
  }, [containerRef, dependencyKey]);
}
