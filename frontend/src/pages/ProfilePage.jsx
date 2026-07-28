import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import ListingCard from '../components/ListingCard.jsx';
import StarRating from '../components/StarRating.jsx';
import Spinner from '../components/Spinner.jsx';
import { formatDate, ROLE_LABELS } from '../api/format.js';

export default function ProfilePage() {
  const { userId } = useParams();
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 0, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    api.get(`/users/${userId}/profile`)
      .then((res) => setProfile(res.data))
      .catch((error) => toast.error(extractErrorMessage(error, 'Profil yüklenemedi.')))
      .finally(() => setLoading(false));
  }, [userId]);

  useEffect(load, [load]);

  const submitReview = async (e) => {
    e.preventDefault();
    if (reviewForm.rating === 0) {
      toast.error('Lütfen bir puan seç (1-5 yıldız).');
      return;
    }
    setSubmitting(true);
    try {
      await api.post(`/reviews/landlord/${userId}`, {
        rating: reviewForm.rating,
        comment: reviewForm.comment || null,
      });
      toast.success('Değerlendirmen yayınlandı. Teşekkürler!');
      setReviewForm({ rating: 0, comment: '' });
      load();
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Değerlendirme gönderilemedi.'));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !profile) return <Spinner label="Profil yükleniyor..." />;

  const isLandlord = profile.role === 'EV_SAHIBI';
  const canReview =
    isLandlord && user && user.role === 'OGRENCI' && user.id !== profile.id &&
    !profile.reviews.some((review) => review.reviewerId === user.id);

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      {/* Header — Airbnb host-style */}
      <section className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-ink text-4xl font-bold text-white">
          {profile.fullName.charAt(0)}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{profile.fullName}</h1>
          <p className="text-sm text-muted">{ROLE_LABELS[profile.role]}</p>
          {profile.bio && <p className="mt-2 max-w-xl text-sm text-ink">{profile.bio}</p>}
        </div>
        {isLandlord && (
          <div className="rounded-xl2 border border-line px-6 py-4 text-center shadow-float">
            <div className="flex items-center justify-center gap-1.5">
              <Star className="h-5 w-5 fill-ink text-ink" />
              <span className="text-2xl font-bold">
                {profile.reviewCount > 0 ? profile.averageRating.toFixed(1) : '—'}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted">{profile.reviewCount} değerlendirme</p>
          </div>
        )}
      </section>

      {/* Active listings */}
      {profile.activeListings.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold">Aktif İlanlar ({profile.activeListings.length})</h2>
          <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {profile.activeListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      {isLandlord && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold">Değerlendirmeler</h2>

          {canReview && (
            <form onSubmit={submitReview} className="mt-5 rounded-xl2 border border-line p-5">
              <p className="font-medium">Bu ev sahibini değerlendir</p>
              <div className="mt-3">
                <StarRating
                  value={reviewForm.rating}
                  onChange={(rating) => setReviewForm({ ...reviewForm, rating })}
                  size="h-7 w-7"
                />
              </div>
              <textarea
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                maxLength={1000}
                rows={3}
                placeholder="Deneyimini kısaca anlat (isteğe bağlı)..."
                className="input mt-3 resize-none"
              />
              <button type="submit" className="btn-primary mt-3" disabled={submitting}>
                {submitting ? 'Gönderiliyor...' : 'Değerlendirmeyi Gönder'}
              </button>
              <p className="mt-2 text-xs text-muted">
                Not: Değerlendirme yapabilmek için bu ev sahibinin kabul ettiği bir başvurun olmalı.
              </p>
            </form>
          )}

          {profile.reviews.length === 0 ? (
            <p className="mt-5 text-sm text-muted">Henüz değerlendirme yok.</p>
          ) : (
            <ul className="mt-5 grid gap-5 sm:grid-cols-2">
              {profile.reviews.map((review) => (
                <li key={review.id} className="rounded-xl2 border border-line p-5">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{review.reviewerName}</p>
                    <StarRating value={review.rating} size="h-4 w-4" />
                  </div>
                  <p className="mt-0.5 text-xs text-muted">{formatDate(review.createdAt)}</p>
                  {review.comment && <p className="mt-2 text-sm text-ink">{review.comment}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </main>
  );
}
