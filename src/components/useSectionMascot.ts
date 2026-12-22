import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';

gsap.registerPlugin(useGSAP, ScrollTrigger);
export function useSectionMascot(kind: 'projects' | 'skills' | 'certifications', ready: boolean) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const el = root.current;
    const section = el?.closest('section');
    if (!el || !section || !ready) return;
    const media = gsap.matchMedia();
    const setup = () => media.add('(min-width: 1280px)', () => {
      const images = el.querySelectorAll('img');
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const card = section.querySelector<HTMLElement>('#company-projects .grid > a');
      const highlights = section.querySelectorAll<HTMLElement>(kind === 'skills' ? '[data-skill-category]' : '[data-certificate-card]');
      const originals = Array.from(highlights, node => node.getAttribute('style'));
      const border = card?.style.borderColor ?? '';
      let animation: gsap.core.Timeline | undefined;
      const restore = () => {
        if (card) card.style.borderColor = border;
        highlights.forEach((node, i) => {
          if (originals[i] === null) node.removeAttribute('style');
          else node.setAttribute('style', originals[i]!);
        });
      };
      const show = () => {
        animation?.kill(); gsap.killTweensOf(images); restore();
        if (reduced) { gsap.set(images, { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0 }); return; }
        animation = gsap.timeline();
        if (kind === 'projects') {
          animation.fromTo(images[0], { x: -150, opacity: 0, rotation: -8 }, { x: 0, opacity: 1, rotation: 0, duration: 0.8, ease: 'power3.out' })
            .fromTo(images[1], { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.4)' }, 0.6);
          if (card) animation.to(card, { borderColor: '#A5B4FC', duration: 0.5 }, 0.6);
        } else {
          const cert = kind === 'certifications';
          animation.fromTo(images, { x: cert ? 0 : 80, y: cert ? 40 : 6, opacity: 0, scale: cert ? 0.8 : 0.85, rotation: cert ? -5 : 6 },
            { x: 0, y: 0, opacity: 1, scale: 1, rotation: 0, duration: cert ? 0.7 : 0.8, ease: 'power3.out' });
          if (cert) animation.to(images, { y: -8, scale: 1.05, duration: 0.2, repeat: 1, yoyo: true, ease: 'sine.inOut' });
          highlights.forEach((node, i) => {
            animation!.to(node, cert ? { borderColor: '#A5B4FC', duration: 0.25, repeat: 1, yoyo: true }
              : { boxShadow: `0 0 0 2px ${getComputedStyle(node).color}`, duration: 0.25, repeat: 1, yoyo: true }, 1.1 + i * 0.15);
          });
        }
      };
      const hide = () => {
        animation?.kill(); restore();
        gsap.to(images, { opacity: 0, x: kind === 'projects' ? -100 : kind === 'skills' ? 40 : 0,
          y: kind === 'certifications' ? 20 : 0, duration: reduced ? 0 : 0.3, overwrite: true });
      };
      const trigger = ScrollTrigger.create({ trigger: section, start: 'top 75%', end: 'bottom 20%',
        onEnter: show, onEnterBack: show, onLeave: hide, onLeaveBack: hide });
      return () => { trigger.kill(); animation?.kill(); gsap.killTweensOf(images); restore(); };
    });
    const intro = el.closest<HTMLElement>('[inert]');
    const observer = new MutationObserver(() => {
      if (intro && !intro.inert) { observer.disconnect(); setup(); ScrollTrigger.refresh(); }
    });
    if (intro) observer.observe(intro, { attributes: true, attributeFilter: ['inert'] });
    else setup();
    const resize = new ResizeObserver(() => ScrollTrigger.refresh());
    resize.observe(section);
    return () => { observer.disconnect(); resize.disconnect(); media.revert(); };
  }, { scope: root, dependencies: [kind, ready], revertOnUpdate: true });
  return root;
}
