import React, { useEffect, useState } from 'react';
import { ALL_BANNERS } from '../data/megaPackData';

interface CollectorBannerArtProps {
  bannerId: string;
  customUrl?: string;
  className?: string;
}

export const CollectorBannerArt: React.FC<CollectorBannerArtProps> = ({
  bannerId,
  customUrl,
  className = 'w-full h-full',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const banner = ALL_BANNERS.find((b) => b.id === bannerId) ?? ALL_BANNERS[0];
  const src = customUrl || banner.bannerImage;

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={banner.title}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`${className} object-cover`}
      />
    );
  }

  return (
    <div
      className={`${className} flex items-end p-3`}
      style={{
        background: `linear-gradient(135deg, ${banner.primaryColor}, ${banner.secondaryColor})`,
      }}
    >
      <span className="text-xs font-semibold text-white/90 truncate">{banner.title}</span>
    </div>
  );
};
