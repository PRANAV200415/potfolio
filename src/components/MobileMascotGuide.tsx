import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '../lib/gsap';
import './MobileMascotGuide.css';

const ASSETS = { projects: 'project-cat.png', skills: 'skills-cat.png', certifications: 'certification-cat.png' };
type Section = keyof typeof ASSETS;

export function MobileMascotGuide() {
  const root = useRef<HTMLDivElement>(null);
  const active = useRef<Section | null>(null);
  useGSAP(() => {
    const el = root.current!;
    const img = el.querySelector('img')!;
    const media = gsap.matchMedia();
    let cancelled = false;
    const assets = Object.entries(ASSETS).map(([id, path]) => new Promise<Section | null>(resolve => {
      const image = new Image();
      image.onload = () => resolve(id as Section);
      image.onerror = () => resolve(null);
      image.src = `${import.meta.env.BASE_URL}${path}`;
    }));
    void Promise.all(assets).then(available => {
      if (cancelled) return;
      media.add('(max-width: 1499px)', () => {
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const sections = Object.keys(ASSETS).map(id => document.getElementById(id)).filter((node): node is HTMLElement => !!node);
        let transition: gsap.core.Timeline | undefined;
        let last: Section | null | undefined;
        let hidden = true;
        const update = () => {
          const line = innerHeight * 0.55;
          const section = sections.find(node => {
            const rect = node.getBoundingClientRect();
            return rect.top <= line && rect.bottom > line;
          });
          const id = section?.id as Section | undefined;
          const rect = el.getBoundingClientRect();
          const blocked = innerHeight < 500 || !!el.closest('[inert]') || !!document.querySelector('dialog[open]') || !!Array.from(section?.querySelectorAll('a,button') ?? []).find(node => {
            const box = node.getBoundingClientRect();
            return box.width && box.height && box.left < rect.right && box.right > rect.left && box.top < rect.bottom && box.bottom > rect.top;
          });
          const next = id && available.includes(id) ? id : null;
          active.current = next;
          if (last !== next) {
            last = next; transition?.kill();
            transition = gsap.timeline().to(img, { opacity: 0, scale: 0.85, duration: reduced ? 0 : 0.15, overwrite: true })
              .call(() => { if (next) img.src = `${import.meta.env.BASE_URL}${ASSETS[next]}`; })
              .to(img, { opacity: next ? 1 : 0, scale: 1, duration: reduced ? 0 : 0.25, ease: 'power2.out' });
          }
          if (hidden !== blocked) { hidden = blocked; gsap.to(el, { opacity: blocked ? 0 : 1, duration: reduced ? 0 : 0.12, overwrite: true }); }
        };
        const triggers = sections.map(section => ScrollTrigger.create({ trigger: section, start: 'top 55%', end: 'bottom 55%',
          onEnter: update, onEnterBack: update, onLeave: update, onLeaveBack: update }));
        const watcher = ScrollTrigger.create({ onUpdate: update, onRefresh: update });
        const observer = new MutationObserver(update);
        const container = el.closest('main')?.parentElement;
        if (container) observer.observe(container, { attributes: true, subtree: true, attributeFilter: ['inert', 'open'] });
        ScrollTrigger.refresh(); update();
        return () => { observer.disconnect(); triggers.forEach(t => t.kill()); watcher.kill(); transition?.kill(); gsap.killTweensOf(el); gsap.killTweensOf(img); active.current = null; };
      });
    });
    return () => { cancelled = true; media.revert(); };
  }, { scope: root });
  return <div ref={root} className="mobile-mascot-guide" aria-hidden="true"><img alt="" draggable={false} /></div>;
}
