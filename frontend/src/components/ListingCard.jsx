import { Link } from 'react-router-dom';
import ImageCarousel from './ImageCarousel.jsx';
import { formatPrice, LISTING_TYPE_LABELS } from '../api/format.js';

/** Airbnb-style listing card: photo carousel, location, title, price. */
export default function ListingCard({ listing }) {
  const isMonthly = listing.type !== 'ESYA';

  return (
    <Link
      to={`/ilan/${listing.id}`}
      className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink rounded-xl2"
    >
      <ImageCarousel
        photos={listing.photoUrls}
        alt={listing.title}
        className="aspect-square rounded-xl2"
      />
      <div className="mt-3 space-y-0.5">
        <div className="flex items-start justify-between gap-2">
          <p className="text-[15px] font-semibold text-ink">
            {listing.district}, {listing.city}
          </p>
          <span className="shrink-0 rounded-full bg-surface px-2 py-0.5 text-[11px] font-medium text-muted">
            {LISTING_TYPE_LABELS[listing.type]}
          </span>
        </div>
        <p className="line-clamp-1 text-[15px] text-muted">{listing.title}</p>
        <p className="pt-0.5 text-[15px] text-ink">
          <span className="font-semibold">{formatPrice(listing.price)}</span>
          {isMonthly && <span className="text-muted"> / ay</span>}
        </p>
      </div>
    </Link>
  );
}
