import { Star } from 'lucide-react';

/** Read-only or interactive 1-5 star rating. */
export default function StarRating({ value = 0, onChange, size = 'h-5 w-5' }) {
  const interactive = typeof onChange === 'function';

  return (
    <div className="flex items-center gap-0.5" role={interactive ? 'radiogroup' : undefined}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(value);
        const StarEl = (
          <Star
            className={`${size} ${filled ? 'fill-ink text-ink' : 'text-line'} ${
              interactive ? 'transition hover:scale-110' : ''
            }`}
          />
        );
        return interactive ? (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={star === value}
            aria-label={`${star} yıldız`}
            onClick={() => onChange(star)}
          >
            {StarEl}
          </button>
        ) : (
          <span key={star}>{StarEl}</span>
        );
      })}
    </div>
  );
}
