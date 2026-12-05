import React, { useState } from 'react';
import { Sprout } from 'lucide-react';

interface PhotoPatchProps {
  src: string;
  alt: string;
  className?: string;
}

export const PhotoPatch: React.FC<PhotoPatchProps> = ({ src, alt, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`bg-[#E7E2D8] text-[#14532D] flex items-center justify-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sprout className="w-6 h-6 opacity-70" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover bg-[#E7E2D8] ${className}`}
    />
  );
};
