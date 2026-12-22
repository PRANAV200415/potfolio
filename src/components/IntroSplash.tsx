import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { PROFILE } from '../data/profile';
import { gsap } from '../lib/gsap';
import './IntroSplash.css';

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const ASSET_TIMEOUT_MS = 500;
const EXIT_START = 2.5;
const MAX_SPLASH_MS = 3000;

gsap.registerPlugin(useGSAP);

export function shouldShowIntro(pathname: string) {
  // App mount gates the intro: reloads replay it, client-side navigation does not.
  return pathname === '/' && !window.matchMedia(REDUCED_MOTION).matches;
}

export function IntroSplash({ onDismiss }: { onDismiss: () => void }) {
  const scope = useRef<HTMLDivElement>(null);
  const cat = useRef<HTMLImageElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    const overlay = scope.current;
    const image = cat.current;
    const skipButton = skip.current;
    if (!overlay || !image || !skipButton) return;

    const motion = window.matchMedia(REDUCED_MOTION);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    skipButton.focus({ preventScroll: true });

    let dismissed = false;
    let started = false;
    const timeline = gsap.timeline({ paused: true, onComplete: dismiss });
    timeline
      .to('.intro-corner', { opacity: 1, duration: 0.25, stagger: 0.04 }, 0)
      .to(image, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0)
      .to('.intro-fueling', { opacity: 1, duration: 0.15 }, 0.12)
      .to('.intro-progress', { scaleX: 1, duration: EXIT_START, ease: 'none' }, 0)
      .to('.intro-identity', { opacity: 1, y: 0, duration: 0.36, stagger: 0.09, ease: 'power3.out' }, 0.32)
      .to('.intro-fueling', { opacity: 0, duration: 0.1 }, 0.85)
      .to('.intro-compiling', { opacity: 1, duration: 0.15 }, 0.95)
      .to('.intro-compiling', { opacity: 0, duration: 0.1 }, 1.85)
      .to('.intro-ready', { opacity: 1, duration: 0.15 }, 1.95)
      .to('.intro-center', { opacity: 0, scale: 0.98, duration: 0.28, ease: 'power2.inOut' }, EXIT_START)
      .to('.intro-corner, .intro-skip', { opacity: 0, duration: 0.22 }, EXIT_START)
      .to(overlay, { opacity: 0, y: -10, duration: 0.3, ease: 'power3.inOut' }, EXIT_START);

    const assetTimeout = window.setTimeout(dismiss, ASSET_TIMEOUT_MS);
    const maxTimeout = window.setTimeout(dismiss, MAX_SPLASH_MS);

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      timeline.pause();
      onDismiss();
    }

    function start() {
      if (dismissed || started) return;
      started = true;
      window.clearTimeout(assetTimeout);
      timeline.play();
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        dismiss();
      }
    }

    function handleMotionChange(event: MediaQueryListEvent) {
      if (event.matches) dismiss();
    }

    skipButton.addEventListener('click', dismiss);
    image.addEventListener('load', start);
    image.addEventListener('error', dismiss);
    window.addEventListener('keydown', handleKey);
    motion.addEventListener('change', handleMotionChange);

    if (motion.matches) dismiss();
    else if (image.complete) {
      if (image.naturalWidth) start();
      else dismiss();
    }

    return () => {
      window.clearTimeout(assetTimeout);
      window.clearTimeout(maxTimeout);
      document.body.style.overflow = previousOverflow;
      skipButton.removeEventListener('click', dismiss);
      image.removeEventListener('load', start);
      image.removeEventListener('error', dismiss);
      window.removeEventListener('keydown', handleKey);
      motion.removeEventListener('change', handleMotionChange);
    };
  }, { scope });

  return (
    <div
      ref={scope}
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
      className="intro-splash fixed inset-0 z-50 grid place-items-center bg-[#F8FAFC]"
    >
      <div className="intro-frame" aria-hidden="true" />
      <div className="intro-corner intro-top-left">
        <span className="intro-dot" aria-hidden="true" />
        PSR · FULL STACK &amp; AI
      </div>
      <div className="intro-corner intro-top-right" aria-hidden="true">01 / BUILD READY</div>
      <div className="intro-corner intro-bottom-left" aria-hidden="true">CODE · CAFFEINE · SHIP</div>
      <button
        ref={skip}
        type="button"
        aria-label="Skip portfolio introduction"
        className="intro-skip"
      >
        SKIP <span aria-hidden="true">→</span>
      </button>

      <div className="intro-center flex w-full flex-col items-center px-6 text-center">
        <img
          ref={cat}
          src={`${import.meta.env.BASE_URL}intro-cat.gif`}
          alt=""
          className="intro-cat h-56 w-56 object-contain mix-blend-multiply sm:h-72 sm:w-72"
        />
        <p className="intro-identity mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {PROFILE.name}
        </p>
        <p className="intro-identity mt-1 bg-gradient-to-r from-indigo-700 to-teal-700 bg-clip-text text-sm font-semibold text-transparent sm:text-base">
          {PROFILE.role}
        </p>
        <div className="intro-status mt-5 font-mono text-xs text-slate-600" aria-hidden="true">
          <span className="intro-fueling">fueling up...</span>
          <span className="intro-compiling">compiling...</span>
          <span className="intro-ready">ready ✓</span>
        </div>
        <div className="mt-2 h-0.5 w-32 overflow-hidden rounded-full bg-slate-900/10" aria-hidden="true">
          <div className="intro-progress h-full w-full bg-gradient-to-r from-indigo-600 to-teal-600" />
        </div>
      </div>
    </div>
  );
}
