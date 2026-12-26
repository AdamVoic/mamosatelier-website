import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface AtelierImageProps {
  src: string;
  alt: string;
  className?: string;
  positionClass?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackTitle?: string;
}

/**
 * Vaizdo komponentas su elegantišku CSS atsarginiu sluoksniu,
 * kad vaizdo įkėlimo sutrikimo atveju niekada neliktų tuščio rėmelio.
 */
export function AtelierImage({
  src,
  alt,
  className = '',
  positionClass = 'object-center',
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackTitle,
}: AtelierImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EFE6D9] text-[#30251F]/70 p-6 text-center ${className}`}
      >
        <Scissors className="w-6 h-6 text-[#B69A71] mb-3" strokeWidth={1.25} />
        {fallbackTitle && (
          <span className="font-serif text-lg tracking-wide text-[#30251F]">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${positionClass} ${className}`}
    />
  );
}
