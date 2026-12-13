import React, { useEffect, useState } from 'react';
import { AVATAR_PRESETS, AvatarPreset } from '../data/megaPackData';

interface CollectorAvatarArtProps {
  avatarId: string;
  customUrl?: string;
  alt: string;
  className?: string;
}

export const CollectorAvatarArt: React.FC<CollectorAvatarArtProps> = ({
  avatarId,
  customUrl,
  alt,
  className = 'w-full h-full',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const preset: AvatarPreset =
    AVATAR_PRESETS.find((a) => a.id === avatarId) ?? AVATAR_PRESETS[0];

  const photoSrc = customUrl || preset.src;

  useEffect(() => {
    setImgFailed(false);
  }, [photoSrc]);

  if (photoSrc && !imgFailed) {
    return (
      <img
        src={photoSrc}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`${className} object-cover object-top`}
      />
    );
  }

  return (
    <div
      className={`${className} flex items-center justify-center font-display font-bold text-lg text-slate-100`}
      style={{ backgroundColor: preset.fallbackBg }}
    >
      {preset.name.slice(0, 2).toUpperCase()}
    </div>
  );
};
