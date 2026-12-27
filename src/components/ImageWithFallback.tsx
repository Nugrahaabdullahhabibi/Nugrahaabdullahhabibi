import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function ImageWithFallback({
  src,
  alt,
  title,
  className = '',
}: ImageWithFallbackProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-emerald-950/30 p-6 text-center text-zinc-400 ${className}`}
      >
        <ImageOff className="mb-3 h-6 w-6 text-emerald-400/70" aria-hidden="true" />
        <span className="font-mono text-xs text-zinc-300">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
