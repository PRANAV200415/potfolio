import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowUp, Sparkles, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { gsap, ScrollTrigger } from '../lib/gsap';

export function MascotCat() {
  const [dismissed, setDismissed] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const catBtnRef = useRef<HTMLButtonElement | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (dismissed) return;
    const catEl = catBtnRef.current;
    if (!catEl) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const rotateTo = gsap.quickTo(catEl, 'rotation', {
          duration: 0.4,
          ease: 'power2.out',
        });

        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            // Subtle tilt synced lightly with scroll velocity (-6deg to +6deg)
            const velocityTilt = Math.max(-6, Math.min(6, self.getVelocity() / 450));
            rotateTo(velocityTilt);
          },
        });
      });
    }, catEl);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [dismissed]);

  if (dismissed) return null;

  const handleToggleBubble = () => {
    const catEl = catBtnRef.current;
    if (catEl && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        catEl,
        { scale: 0.92, rotation: -6 },
        { scale: 1, rotation: 0, duration: 0.35, ease: 'back.out(2)' }
      );
    }
    setBubbleOpen((v) => !v);
  };

  const handleJumpGst = () => {
    setBubbleOpen(false);
    navigate('/projects/gst-rag');
  };

  const handleBackToTop = () => {
    setBubbleOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2 sm:right-5 sm:bottom-5">
      {/* Compact Speech Bubble */}
      {bubbleOpen && (
        <div className="animate-page-enter flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white/95 px-3 py-2 shadow-lg shadow-indigo-950/10 backdrop-blur-xs">
          <button
            type="button"
            onClick={handleJumpGst}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-[11px] font-semibold text-[#3730A3] transition-colors hover:bg-indigo-100"
          >
            <Sparkles className="h-3 w-3 text-[#0284C7]" />
            GST RAG
          </button>
          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-200"
          >
            <ArrowUp className="h-3 w-3" />
            Top
          </button>
          <a
            href={PROFILE.resumePath}
            download="Pranav_Santosh_Rao_Resume.pdf"
            onClick={() => setBubbleOpen(false)}
            className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-[#059669] transition-colors hover:bg-emerald-100"
          >
            <Download className="h-3 w-3" />
            Resume
          </a>
          <button
            type="button"
            aria-label="Hide mascot"
            onClick={() => setDismissed(true)}
            className="ml-0.5 cursor-pointer rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Sticker-style Cat Button + Tiny Corner Dismiss */}
      <div className="group relative">
        <button
          type="button"
          aria-label="Hide corner mascot"
          onClick={() => setDismissed(true)}
          className="absolute -top-1 -right-1 z-10 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 opacity-0 shadow-xs transition-opacity group-hover:opacity-100 hover:text-slate-900 focus:opacity-100"
        >
          <X className="h-3 w-3" />
        </button>

        <button
          ref={catBtnRef}
          type="button"
          onClick={handleToggleBubble}
          aria-label="Toggle quick navigation mascot"
          className="animate-mascot-bob h-14 w-14 cursor-pointer transition-transform duration-200 hover:-rotate-3 hover:scale-105 active:scale-95 sm:h-16 sm:w-16 md:h-20 md:w-20"
        >
          <svg
            viewBox="0 0 110 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full drop-shadow-md"
          >
            {/* White sticker outer outline */}
            <path
              d="M27 36 L22 15 L41 25 C46 23 54 23 59 25 L78 15 L73 36 C80 43 83 52 82 62 C86 67 90 73 94 70 C98 67 102 72 98 79 C94 86 84 89 75 86 C69 92 60 95 50 95 C33 95 20 82 20 63 C20 53 22 43 27 36 Z"
              fill="#FFFFFF"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinejoin="round"
            />

            {/* Tail with soft pink tip */}
            <g className="animate-tail-sway">
              <path
                d="M73 76 C84 79 92 75 95 69 C97 65 102 68 99 75 C95 83 84 87 72 83"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M91 73 C94 71 96 69 97 70 C99 72 97 76 93 78"
                fill="#FDA4AF"
              />
            </g>

            {/* Ears */}
            <path
              d="M28 38 L24 17 L42 27"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M29 33 L27 22 L38 28 Z" fill="#FECDD3" />

            <path
              d="M72 38 L76 17 L58 27"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path d="M71 33 L73 22 L62 28 Z" fill="#FECDD3" />

            {/* Head & Body */}
            <ellipse
              cx="50"
              cy="60"
              rx="29"
              ry="30"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="2.5"
            />

            {/* Soft pink blush */}
            <ellipse cx="32" cy="60" rx="5.5" ry="3.2" fill="#FDA4AF" fillOpacity="0.65" />
            <ellipse cx="68" cy="60" rx="5.5" ry="3.2" fill="#FDA4AF" fillOpacity="0.65" />

            {/* Round dark sunglasses */}
            <circle cx="38" cy="50" r="10.5" fill="#0F172A" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="62" cy="50" r="10.5" fill="#0F172A" stroke="#1E293B" strokeWidth="2.2" />
            <path d="M48.5 49 H51.5" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M23 48 L27.5 49.5" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M72.5 49.5 L77 48" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />

            {/* Subtle lens reflections */}
            <path
              d="M33 46 C34.5 43.5 37.5 43 39.5 44"
              stroke="#E2E8F0"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M57 46 C58.5 43.5 61.5 43 63.5 44"
              stroke="#E2E8F0"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Tiny nose & cat smile */}
            <path
              d="M48 61.5 L52 61.5 L50 64 Z"
              fill="#FB7185"
            />
            <path
              d="M45 66.5 Q47.5 69 50 66 Q52.5 69 55 66.5"
              stroke="#1E293B"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Little paws */}
            <ellipse cx="40" cy="88" rx="6" ry="3.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
            <ellipse cx="60" cy="88" rx="6" ry="3.5" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
          </svg>
        </button>
      </div>
    </div>
  );
}
