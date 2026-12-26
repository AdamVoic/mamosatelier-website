import { useEffect } from 'react';

/**
 * Užrakina puslapio slinkimą, kai atidarytas modalinis langas arba galerijos peržiūra.
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [locked]);
}
