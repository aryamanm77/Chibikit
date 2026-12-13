import React from 'react';
import { ALL_FRAMES } from '../data/megaPackData';

interface CollectorFrameArtProps {
  frameId: string;
  className?: string;
  animated?: boolean;
}

export const CollectorFrameArt: React.FC<CollectorFrameArtProps> = ({
  frameId,
  className = 'w-full h-full',
  animated = true,
}) => {
  const anim = (cls: string) => (animated ? cls : '');
  const uid = `cf-${frameId}`;
  const meta = ALL_FRAMES.find((f) => f.id === frameId) ?? ALL_FRAMES[0];

  const renderFrame = () => {
    switch (frameId) {
      /* ==================== SPIDER-VERSE & MARVEL NOIR ==================== */
      case 'frame-spiderverse-glitch':
        return (
          <g>
            <circle cx="97.5" cy="100" r="78" fill="none" stroke="#38BDF8" strokeWidth="5" opacity="0.72" className={anim('vfx-anim-glitch')} />
            <circle cx="102.5" cy="100" r="78" fill="none" stroke="#EF4444" strokeWidth="5" opacity="0.82" className={anim('vfx-anim-glitch')} />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#090B10" strokeWidth="18" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#DC2626" strokeWidth="9" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#0B0D12" strokeWidth="2.5" strokeDasharray="12 10" />
            <g className={anim('vfx-anim-orbit')}>
              <circle cx="100" cy="13" r="4" fill="#38BDF8" />
              <circle cx="187" cy="100" r="3.5" fill="#F8FAFC" />
              <circle cx="100" cy="187" r="4" fill="#EF4444" />
              <circle cx="13" cy="100" r="3.5" fill="#F8FAFC" />
            </g>
          </g>
        );

      case 'frame-noir-katana':
        return (
          <g>
            <g stroke="#18181B" strokeWidth="7" strokeLinecap="round">
              <line x1="42" y1="42" x2="18" y2="16" />
              <line x1="158" y1="42" x2="182" y2="16" />
            </g>
            <g stroke="#E2E8F0" strokeWidth="2" strokeLinecap="round">
              <line x1="40" y1="40" x2="20" y2="18" />
              <line x1="160" y1="40" x2="180" y2="18" />
            </g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#09090B" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#3F3F46" strokeWidth="11" />
            <circle cx="100" cy="100" r="85" fill="none" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="36 86" className={anim('vfx-anim-orbit-fast')} />
          </g>
        );

      case 'frame-symbiote-tux':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#020617" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="52 38" className={anim('vfx-anim-orbit')} />
            <g transform="translate(100,178)">
              <polygon points="-16,-8 0,0 -16,8" fill="#09090B" stroke="#F8FAFC" strokeWidth="2" />
              <polygon points="16,-8 0,0 16,8" fill="#09090B" stroke="#F8FAFC" strokeWidth="2" />
              <circle cx="0" cy="0" r="4" fill="#F8FAFC" />
            </g>
          </g>
        );

      case 'frame-plush-cozy':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#18181B" strokeWidth="20" />
            <path d="M100 22 A78 78 0 0 1 100 178" fill="none" stroke="#DC2626" strokeWidth="12" />
            <path d="M100 178 A78 78 0 0 1 100 22" fill="none" stroke="#F472B6" strokeWidth="12" />
            <g transform="translate(46,36) rotate(-26)" className={anim('vfx-anim-plasma')}>
              <ellipse cx="-11" cy="0" rx="11" ry="8" fill="#F9A8D4" stroke="#831843" strokeWidth="2.5" />
              <ellipse cx="11" cy="0" rx="11" ry="8" fill="#F9A8D4" stroke="#831843" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="4.5" fill="#F472B6" />
            </g>
          </g>
        );

      case 'frame-spider-2099':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#0F172A" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#1D4ED8" strokeWidth="12" />
            <circle cx="100" cy="100" r="85" fill="none" stroke="#EF4444" strokeWidth="3.5" strokeDasharray="24 14" className={anim('vfx-anim-orbit-fast')} />
            <circle cx="100" cy="100" r="71" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="12 18" className={anim('vfx-anim-orbit-ccw')} />
          </g>
        );

      case 'frame-spider-gwen':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-gwen`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EC4899" />
                <stop offset="50%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#2DD4BF" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#0F172A" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke={`url(#${uid}-gwen)`} strokeWidth="12" />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#2DD4BF" strokeWidth="2.5" strokeDasharray="22 28" className={anim('vfx-anim-orbit')} />
          </g>
        );

      /* ==================== AVENGERS & MARVEL ==================== */
      case 'frame-mark85-ring':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#450A0A" strokeWidth="21" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#B91C1C" strokeWidth="13" />
            <circle cx="100" cy="100" r="84" fill="none" stroke="#FBBF24" strokeWidth="4" strokeDasharray="34 22" />
            <circle cx="100" cy="100" r="70" fill="none" stroke="#38BDF8" strokeWidth="3" strokeDasharray="20 14" className={anim('vfx-anim-orbit-fast')} />
            <circle cx="100" cy="178" r="10" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.5" />
            <circle cx="100" cy="178" r="5" fill="#E0F2FE" className={anim('vfx-anim-plasma')} />
          </g>
        );

      case 'frame-cap-shield':
        return (
          <g>
            <circle cx="100" cy="100" r="84" fill="none" stroke="#DC2626" strokeWidth="7" />
            <circle cx="100" cy="100" r="77" fill="none" stroke="#F8FAFC" strokeWidth="6" />
            <circle cx="100" cy="100" r="71" fill="none" stroke="#1D4ED8" strokeWidth="6" />
            <polygon points="100,8 103,17 112,17 105,22 108,31 100,25 92,31 95,22 88,17 97,17" fill="#F8FAFC" stroke="#1D4ED8" strokeWidth="1.5" className={anim('vfx-anim-plasma')} />
          </g>
        );

      case 'frame-thor-storm':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#1E293B" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#64748B" strokeWidth="10" />
            <g className={anim('vfx-anim-arc')} stroke="#38BDF8" strokeWidth="3.5" fill="none" strokeLinecap="round">
              <polyline points="24,62 12,84 24,96 14,124" />
              <polyline points="176,62 188,86 176,98 186,126" />
              <circle cx="100" cy="100" r="85" strokeDasharray="18 28" />
            </g>
          </g>
        );

      case 'frame-scarlet-hex':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#4C0519" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#E11D48" strokeWidth="10" />
            <path d="M74 28 L84 8 L100 22 L116 8 L126 28 Z" fill="#E11D48" stroke="#FDA4AF" strokeWidth="2" />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="30 20" className={anim('vfx-anim-orbit')} />
          </g>
        );

      case 'frame-strange-portal':
        return (
          <g>
            <circle cx="100" cy="100" r="82" fill="none" stroke="#EA580C" strokeWidth="6" strokeDasharray="14 6" className={anim('vfx-anim-orbit-fast')} />
            <circle cx="100" cy="100" r="74" fill="none" stroke="#FDE047" strokeWidth="4" strokeDasharray="24 12" className={anim('vfx-anim-orbit-ccw')} />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#FB923C" strokeWidth="2" opacity="0.85" />
          </g>
        );

      /* ==================== STAR WARS ==================== */
      case 'frame-vader-kyber':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#09090B" strokeWidth="22" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#DC2626" strokeWidth="7" className={anim('vfx-anim-plasma')} />
            <circle cx="100" cy="100" r="85" fill="none" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="44 36" className={anim('vfx-anim-orbit-fast')} />
          </g>
        );

      case 'frame-jedi-twin':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#0F172A" strokeWidth="20" />
            <path d="M100 22 A78 78 0 0 1 100 178" fill="none" stroke="#38BDF8" strokeWidth="8" className={anim('vfx-anim-plasma')} />
            <path d="M100 178 A78 78 0 0 1 100 22" fill="none" stroke="#10B981" strokeWidth="8" className={anim('vfx-anim-plasma')} />
          </g>
        );

      case 'frame-beskar-ring':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#334155" strokeWidth="22" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#94A3B8" strokeWidth="12" />
            <path d="M84 12 L116 12 L100 28 Z" fill="#0F172A" stroke="#E2E8F0" strokeWidth="2" />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#F59E0B" strokeWidth="2" strokeDasharray="16 54" className={anim('vfx-anim-orbit')} />
          </g>
        );

      case 'frame-imperial-hud':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#1E293B" strokeWidth="14" />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeDasharray="30 16" className={anim('vfx-anim-orbit')} />
            <circle cx="100" cy="100" r="70" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="10 10" className={anim('vfx-anim-orbit-ccw')} />
          </g>
        );

      /* ==================== DISNEY & PIXAR ==================== */
      case 'frame-disney-pixie':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#1E3A8A" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#FBBF24" strokeWidth="8" />
            <g className={anim('vfx-anim-orbit')} fill="#FDE047">
              <circle cx="100" cy="14" r="4.5" />
              <circle cx="186" cy="100" r="4" />
              <circle cx="100" cy="186" r="4.5" />
              <circle cx="14" cy="100" r="4" />
            </g>
          </g>
        );

      case 'frame-frozen-crown':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#1E1B4B" strokeWidth="18" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#7DD3FC" strokeWidth="10" />
            <polygon points="100,6 106,22 94,22" fill="#E0F2FE" />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#C084FC" strokeWidth="2.5" strokeDasharray="18 22" className={anim('vfx-anim-orbit')} />
          </g>
        );

      /* ==================== BATMAN & GOTHAM ==================== */
      case 'frame-batsignal-gold':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#09090B" strokeWidth="22" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#FBBF24" strokeWidth="8" />
            <path d="M84 22 L90 8 L96 20 L104 20 L110 8 L116 22 Z" fill="#09090B" stroke="#FBBF24" strokeWidth="2" />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#FDE68A" strokeWidth="2.5" strokeDasharray="36 74" className={anim('vfx-anim-orbit')} />
          </g>
        );

      case 'frame-batman-beyond':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#09090B" strokeWidth="22" />
            <circle cx="100" cy="100" r="84" fill="none" stroke="#EF4444" strokeWidth="4" strokeDasharray="40 24" className={anim('vfx-anim-orbit-fast')} />
            <path d="M74 176 L100 166 L126 176 L100 186 Z" fill="#EF4444" />
          </g>
        );

      case 'frame-arkham-carbon':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#09090B" strokeWidth="22" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#334155" strokeWidth="12" strokeDasharray="14 4" />
            <circle cx="100" cy="100" r="85" fill="none" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="24 64" className={anim('vfx-anim-orbit')} />
          </g>
        );

      /* ==================== SUPERMAN & DC ==================== */
      case 'frame-superman-solar':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#1D4ED8" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#DC2626" strokeWidth="10" />
            <circle cx="100" cy="100" r="85" fill="none" stroke="#FBBF24" strokeWidth="4" strokeDasharray="38 18" className={anim('vfx-anim-orbit')} />
            <polygon points="100,168 114,178 100,190 86,178" fill="#FBBF24" stroke="#DC2626" strokeWidth="2.5" />
          </g>
        );

      case 'frame-speedforce-bolt':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#7F1D1D" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#DC2626" strokeWidth="11" />
            <circle cx="100" cy="100" r="85" fill="none" stroke="#FACC15" strokeWidth="4" strokeDasharray="26 16" className={anim('vfx-anim-orbit-fast')} />
            <polyline points="20,92 8,82 18,74" fill="none" stroke="#FACC15" strokeWidth="3.5" />
            <polyline points="180,92 192,82 182,74" fill="none" stroke="#FACC15" strokeWidth="3.5" />
          </g>
        );

      case 'frame-lantern-emerald':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#064E3B" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#10B981" strokeWidth="10" className={anim('vfx-anim-plasma')} />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#6EE7B7" strokeWidth="2.5" strokeDasharray="28 18" className={anim('vfx-anim-orbit')} />
          </g>
        );

      /* ==================== WB & WIZARDING ==================== */
      case 'frame-hogwarts-gold':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#451A03" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#D97706" strokeWidth="10" />
            <g className={anim('vfx-anim-orbit')}>
              <circle cx="100" cy="14" r="4" fill="#DC2626" />
              <circle cx="186" cy="100" r="4" fill="#10B981" />
              <circle cx="100" cy="186" r="4" fill="#2563EB" />
              <circle cx="14" cy="100" r="4" fill="#FACC15" />
            </g>
          </g>
        );

      case 'frame-matrix-code':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#022C22" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#22C55E" strokeWidth="7" strokeDasharray="8 6" className={anim('vfx-anim-orbit-fast')} />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#86EFAC" strokeWidth="2" strokeDasharray="16 24" className={anim('vfx-anim-orbit-ccw')} />
          </g>
        );

      /* ==================== WINTER & VICE CITY ==================== */
      case 'frame-winter-frost':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-aurora`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#EC4899" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#0B1120" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke={`url(#${uid}-aurora)`} strokeWidth="11" />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#E0F2FE" strokeWidth="2.5" strokeDasharray="10 22" className={anim('vfx-anim-orbit')} />
          </g>
        );

      case 'frame-winter-lights':
        return (
          <g>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#052E16" strokeWidth="22" />
            <circle cx="100" cy="100" r="78" fill="none" stroke="#15803D" strokeWidth="13" />
            <g className={anim('vfx-anim-plasma')}>
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
                const rad = (deg * Math.PI) / 180;
                return (
                  <circle
                    key={deg}
                    cx={100 + Math.cos(rad) * 78}
                    cy={100 + Math.sin(rad) * 78}
                    r="4"
                    fill={idx % 2 === 0 ? '#FDE047' : '#FB923C'}
                  />
                );
              })}
            </g>
            <g transform="translate(100,20)">
              <ellipse cx="-12" cy="0" rx="12" ry="7" fill="#DC2626" stroke="#450A0A" strokeWidth="2" />
              <ellipse cx="12" cy="0" rx="12" ry="7" fill="#DC2626" stroke="#450A0A" strokeWidth="2" />
              <circle cx="0" cy="0" r="4.5" fill="#EF4444" />
            </g>
          </g>
        );

      case 'frame-vice-sunset':
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-vice`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F472B6" />
                <stop offset="52%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#A855F7" />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#1E0B2E" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke={`url(#${uid}-vice)`} strokeWidth="12" />
            <circle cx="100" cy="100" r="86" fill="none" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="36 74" className={anim('vfx-anim-orbit')} />
          </g>
        );

      /* ==================== UNIVERSAL COLLECTOR RING FALLBACK (for all remaining specialized IDs) ==================== */
      default:
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-def`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={meta.primaryColor} />
                <stop offset="100%" stopColor={meta.secondaryColor} />
              </linearGradient>
            </defs>
            <circle cx="100" cy="100" r="78" fill="none" stroke="#090B10" strokeWidth="20" />
            <circle cx="100" cy="100" r="78" fill="none" stroke={`url(#${uid}-def)`} strokeWidth="11" />
            <circle cx="100" cy="100" r="86" fill="none" stroke={meta.primaryColor} strokeWidth="3" strokeDasharray="28 24" className={anim('vfx-anim-orbit')} />
            <g className={anim('vfx-anim-plasma')}>
              <circle cx="100" cy="14" r="4" fill={meta.primaryColor} />
              <circle cx="100" cy="186" r="4" fill={meta.secondaryColor} />
            </g>
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {renderFrame()}
    </svg>
  );
};
