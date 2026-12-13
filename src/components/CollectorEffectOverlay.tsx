import React from 'react';

interface CollectorEffectOverlayProps {
  effectId: string;
  animated?: boolean;
}

export const CollectorEffectOverlay: React.FC<CollectorEffectOverlayProps> = ({
  effectId,
  animated = true,
}) => {
  if (effectId === 'none') return null;

  const anim = (cls: string) => (animated ? cls : '');

  const renderSvg = () => {
    switch (effectId) {
      case 'snowfall-drift':
        return (
          <>
            <g className={anim('vfx-anim-snow')}>
              <circle cx="34" cy="36" r="3.2" fill="#FFFFFF" opacity="0.9" />
              <circle cx="96" cy="24" r="2.2" fill="#BAE6FD" opacity="0.85" />
              <circle cx="294" cy="48" r="3.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="332" cy="128" r="2.6" fill="#E0F2FE" opacity="0.8" />
              <circle cx="28" cy="260" r="2.8" fill="#FFFFFF" opacity="0.75" />
              <circle cx="328" cy="316" r="3" fill="#BAE6FD" opacity="0.8" />
            </g>
            <g className={anim('vfx-anim-snow-delay')}>
              <circle cx="62" cy="72" r="2" fill="#FFFFFF" opacity="0.75" />
              <circle cx="238" cy="32" r="2.6" fill="#FFFFFF" opacity="0.85" />
              <circle cx="316" cy="204" r="2.4" fill="#E0F2FE" opacity="0.75" />
              <circle cx="336" cy="378" r="3.2" fill="#FFFFFF" opacity="0.85" />
              <circle cx="22" cy="370" r="2.5" fill="#BAE6FD" opacity="0.8" />
            </g>
          </>
        );

      case 'spiderverse-glitch':
        return (
          <g className={anim('vfx-anim-glitch')}>
            <rect x="292" y="18" width="44" height="4" fill="#38BDF8" opacity="0.85" />
            <rect x="304" y="25" width="38" height="3" fill="#EF4444" opacity="0.9" />
            <rect x="14" y="228" width="26" height="3" fill="#EF4444" opacity="0.8" />
            <rect x="20" y="234" width="20" height="3" fill="#38BDF8" opacity="0.8" />
            <rect x="302" y="394" width="42" height="3.5" fill="#EF4444" opacity="0.8" />
            <rect x="312" y="401" width="30" height="3" fill="#38BDF8" opacity="0.85" />
          </g>
        );

      case 'arc-lightning':
        return (
          <g className={anim('vfx-anim-arc')} fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round">
            <polyline points="306,12 326,38 312,56 340,86" />
            <polyline points="20,276 34,302 22,324 38,354" />
            <polyline points="330,340 318,368 336,388 320,418" />
          </g>
        );

      case 'kyber-sparks':
        return (
          <>
            <g className={anim('vfx-anim-ember')}>
              <rect x="20" y="220" width="3" height="24" rx="1.5" fill="#EF4444" opacity="0.85" />
              <circle cx="332" cy="54" r="3.5" fill="#EF4444" />
              <circle cx="28" cy="378" r="3" fill="#38BDF8" />
            </g>
            <g className={anim('vfx-anim-ember-delay')}>
              <rect x="336" y="246" width="3" height="26" rx="1.5" fill="#38BDF8" opacity="0.85" />
              <circle cx="326" cy="396" r="3" fill="#EF4444" />
            </g>
          </>
        );

      case 'pixie-stardust':
        return (
          <g className={anim('vfx-anim-plasma')}>
            <polygon points="326,28 330,38 340,42 330,46 326,56 322,46 312,42 322,38" fill="#FDE047" />
            <polygon points="28,244 31,251 38,254 31,257 28,264 25,257 18,254 25,251" fill="#FBBF24" />
            <polygon points="334,386 337,394 345,397 337,400 334,408 331,400 323,397 331,394" fill="#FDE047" />
            <circle cx="48" cy="32" r="2.5" fill="#FEF08A" />
            <circle cx="338" cy="186" r="2.8" fill="#FBBF24" />
          </g>
        );

      case 'gotham-rain':
        return (
          <>
            <g className={anim('vfx-anim-snow')} stroke="#94A3B8" strokeWidth="1.5" opacity="0.65" strokeLinecap="round">
              <line x1="28" y1="24" x2="18" y2="54" />
              <line x1="336" y1="36" x2="324" y2="72" />
              <line x1="342" y1="184" x2="332" y2="218" />
              <line x1="24" y1="296" x2="14" y2="332" />
              <line x1="334" y1="348" x2="322" y2="386" />
            </g>
            <path d="M302 28 L314 34 L322 26 L330 34 L342 28 L332 40 L322 36 L312 40 Z" fill="#09090B" stroke="#FBBF24" strokeWidth="1" opacity="0.85" />
          </>
        );

      case 'solar-flare':
        return (
          <g className={anim('vfx-anim-plasma')}>
            <circle cx="336" cy="24" r="24" fill="#FBBF24" opacity="0.24" />
            <line x1="308" y1="24" x2="352" y2="24" stroke="#FEF08A" strokeWidth="2" />
            <line x1="336" y1="6" x2="336" y2="44" stroke="#FEF08A" strokeWidth="2" />
            <rect x="12" y="256" width="3" height="36" rx="1.5" fill="#DC2626" opacity="0.7" />
            <rect x="342" y="346" width="3" height="36" rx="1.5" fill="#FBBF24" opacity="0.8" />
          </g>
        );

      case 'arcane-runes':
        return (
          <g className={anim('vfx-anim-ember')}>
            <rect x="322" y="30" width="12" height="16" rx="3" fill="#FDE047" opacity="0.85" />
            <rect x="18" y="252" width="10" height="14" rx="3" fill="#FB923C" opacity="0.8" />
            <rect x="328" y="376" width="12" height="16" rx="3" fill="#FDE047" opacity="0.85" />
            <circle cx="328" cy="38" r="14" fill="#F59E0B" opacity="0.18" />
          </g>
        );

      case 'matrix-rain':
        return (
          <g className={anim('vfx-anim-snow')} fontFamily="monospace" fontSize="11" fill="#22C55E" opacity="0.75">
            <text x="12" y="48">1</text>
            <text x="12" y="64">0</text>
            <text x="12" y="294">0</text>
            <text x="12" y="310">1</text>
            <text x="338" y="54">0</text>
            <text x="338" y="70">1</text>
            <text x="338" y="218">1</text>
            <text x="338" y="388">0</text>
          </g>
        );

      case 'miami-sunset':
        return (
          <g className={anim('vfx-anim-plasma')}>
            <polygon points="334,22 337,30 345,33 337,36 334,44 331,36 323,33 331,30" fill="#FDE047" />
            <circle cx="344" cy="240" r="3" fill="#FB923C" opacity="0.85" />
            <circle cx="14" cy="364" r="3" fill="#F472B6" opacity="0.8" />
            <polygon points="342,412 344,418 350,420 344,422 342,428 340,422 334,420 340,418" fill="#F472B6" />
          </g>
        );

      case 'molten-embers':
        return (
          <>
            <g className={anim('vfx-anim-ember')}>
              <circle cx="24" cy="284" r="3" fill="#F97316" />
              <circle cx="336" cy="242" r="3.5" fill="#FDE047" />
              <circle cx="20" cy="396" r="2.8" fill="#FB923C" />
            </g>
            <g className={anim('vfx-anim-ember-delay')}>
              <circle cx="332" cy="84" r="2.8" fill="#FB923C" />
              <circle cx="340" cy="392" r="3.2" fill="#F97316" />
            </g>
          </>
        );

      case 'cyber-hud':
      default:
        return (
          <g className={anim('vfx-anim-hud')} stroke="#38BDF8" strokeWidth="2" fill="none" opacity="0.75">
            <polyline points="14,34 14,14 34,14" />
            <polyline points="326,14 346,14 346,34" />
            <polyline points="14,406 14,426 34,426" />
            <polyline points="326,426 346,426 346,406" />
          </g>
        );
    }
  };

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 360 440" className="w-full h-full">
        {renderSvg()}
      </svg>
    </div>
  );
};
