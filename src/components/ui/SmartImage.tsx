import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { cn } from '@/lib/cn';

/**
 * Image with a branded placeholder that stays visible until the real photo
 * decodes, and remains if the photo fails (offline, blocked, 404). The demo
 * must never show a broken-image icon during a live presentation.
 */
export function SmartImage({
  src,
  alt,
  className,
  imgClassName,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');

  return (
    <div className={cn('relative overflow-hidden bg-sage', className)}>
      {/* Placeholder / fallback layer */}
      <div
        className={cn(
          'absolute inset-0 flex items-center justify-center bg-gradient-to-br from-sage to-emerald2/15 transition-opacity duration-500',
          state === 'ready' ? 'opacity-0' : 'opacity-100',
        )}
        aria-hidden="true"
      >
        {state === 'error' && (
          <div className="flex flex-col items-center gap-2 text-forest/50">
            <ImageOff size={26} />
            <span className="text-xs font-medium">Image unavailable</span>
          </div>
        )}
      </div>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setState('ready')}
        onError={() => setState('error')}
        className={cn(
          'h-full w-full object-cover transition-opacity duration-700 ease-calm',
          state === 'ready' ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
      />
    </div>
  );
}
