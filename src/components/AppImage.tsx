import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

interface AppImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const AppImage: React.FC<AppImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle = 'Care Help Centre Junagadh',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B5D5B] to-[#112423] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="h-8 w-8 mb-2 opacity-90" aria-hidden="true" />
        <span className="text-sm font-medium opacity-90">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
