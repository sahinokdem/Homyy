import { useState } from 'react';
import { ChevronLeft, ChevronRight, ImageOff } from 'lucide-react';

/** Airbnb-style photo carousel with dots and hover arrows. */
export default function ImageCarousel({ photos = [], alt = '', className = '' }) {
  const [index, setIndex] = useState(0);

  if (!photos.length) {
    return (
      <div className={`flex items-center justify-center bg-surface text-muted ${className}`}>
        <ImageOff className="h-8 w-8" />
      </div>
    );
  }

  const go = (e, delta) => {
    e.preventDefault();
    e.stopPropagation();
    setIndex((current) => (current + delta + photos.length) % photos.length);
  };

  return (
    <div className={`group relative overflow-hidden ${className}`}>
      <img
        src={photos[index]}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />

      {photos.length > 1 && (
        <>
          <button
            onClick={(e) => go(e, -1)}
            aria-label="Önceki fotoğraf"
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 opacity-0 shadow-float transition hover:scale-105 group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => go(e, 1)}
            aria-label="Sonraki fotoğraf"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-1.5 opacity-0 shadow-float transition hover:scale-105 group-hover:opacity-100 focus-visible:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 gap-1.5">
            {photos.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 w-1.5 rounded-full transition ${
                  i === index ? 'bg-white' : 'bg-white/60'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
