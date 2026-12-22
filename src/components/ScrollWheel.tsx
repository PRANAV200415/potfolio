import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { gsap, ScrollTrigger } from '../lib/gsap';

interface WheelTick {
  id: string;
  label: string;
  targetId: string;
}

const WHEEL_TICKS: WheelTick[] = [
  { id: 'profile', label: 'Profile', targetId: 'profile' },
  { id: 'company', label: 'Company Projects', targetId: 'company-projects' },
  { id: 'academic', label: 'Academic', targetId: 'academic-projects' },
  { id: 'skills', label: 'Skills', targetId: 'skills' },
  { id: 'footer', label: 'Footer', targetId: 'footer' },
];

export function ScrollWheel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const rotorRef = useRef<SVGGElement | null>(null);
  const [activeTick, setActiveTick] = useState<string>('profile');
  const [progressPct, setProgressPct] = useState<number>(0);
  const [expanded, setExpanded] = useState<boolean>(false);

  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const container = containerRef.current;
    const rotor = rotorRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          setProgressPct(Math.round(self.progress * 100));
        },
      });

      if (rotor) {
        mm.add('(prefers-reduced-motion: no-preference)', () => {
          gsap.to(rotor, {
            rotation: 360,
            transformOrigin: '32px 32px',
            ease: 'none',
            scrollTrigger: {
              start: 0,
              end: 'max',
              scrub: 0.35,
            },
          });
        });
      }

      if (isHome) {
        WHEEL_TICKS.forEach((tick) => {
          const targetEl = document.getElementById(tick.targetId);
          if (!targetEl) return;

          ScrollTrigger.create({
            trigger: targetEl,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => setActiveTick(tick.id),
            onEnterBack: () => setActiveTick(tick.id),
          });
        });
      } else {
        setActiveTick('profile');
      }
    }, container);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, [isHome, location.pathname]);

  const scrollToTarget = (targetId: string) => {
    const el =
      document.getElementById(targetId) ??
      (targetId === 'company-projects' || targetId === 'academic-projects'
        ? document.getElementById('projects')
        : null);

    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleTickClick = (tick: WheelTick) => {
    setActiveTick(tick.id);
    setExpanded(false);

    if (tick.targetId === 'footer' || isHome) {
      scrollToTarget(tick.targetId);
      return;
    }

    navigate('/');
    setTimeout(() => {
      scrollToTarget(tick.targetId);
    }, 280);
  };

  return (
    <div ref={containerRef}>
      {/* Tiny floating dial button (xl+ only to prevent overlap on smaller viewports) */}
      <div
        onMouseEnter={() => setExpanded(true)}
        onMouseLeave={() => setExpanded(false)}
        className="fixed bottom-5 left-5 z-40 hidden flex-col items-start gap-2 xl:flex"
      >
        {expanded && (
          <div className="rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-lg shadow-indigo-950/10 backdrop-blur-md">
            <div className="mb-1.5 px-2 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Jump to Section
            </div>
            <div className="flex flex-col gap-1">
              {WHEEL_TICKS.map((tick) => {
                const isActive = tick.id === activeTick;
                return (
                  <button
                    key={tick.id}
                    type="button"
                    onClick={() => handleTickClick(tick)}
                    className={`flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-indigo-50 text-[#3730A3]'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? 'bg-[#3730A3]' : 'bg-slate-300'
                      }`}
                    />
                    {tick.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label="Toggle section scroll wheel"
          title={`Scroll progress: ${progressPct}% — Click to jump`}
          className="flex h-12 w-12 cursor-pointer flex-col items-center justify-center rounded-full border border-slate-200/90 bg-white/95 shadow-md shadow-indigo-950/10 backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
        >
          <svg viewBox="0 0 64 64" className="h-11 w-11" aria-hidden="true">
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2.5"
            />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="#3730A3"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={163.36}
              strokeDashoffset={163.36 - (163.36 * progressPct) / 100}
              transform="rotate(-90 32 32)"
            />
            <g ref={rotorRef}>
              <line
                x1="32"
                y1="12"
                x2="32"
                y2="19"
                stroke="#0284C7"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <line
                x1="32"
                y1="45"
                x2="32"
                y2="52"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>
            <text
              x="32"
              y="35"
              textAnchor="middle"
              fontSize="11"
              fontWeight="700"
              fill="#1E293B"
            >
              {progressPct}%
            </text>
          </svg>
        </button>
      </div>
    </div>
  );
}
