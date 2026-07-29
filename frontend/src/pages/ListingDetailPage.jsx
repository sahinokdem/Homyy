import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Eye, MapPin, BedDouble, Ruler, Sofa, Star } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import ImageCarousel from '../components/ImageCarousel.jsx';
import Spinner from '../components/Spinner.jsx';
import { formatDate, formatPrice, LISTING_TYPE_LABELS, ROLE_LABELS } from '../api/format.js';

export default function ListingDetailPage() {
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applyOpen, setApplyOpen] = useState(false);
  const [applyMessage, setApplyMessage] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    setLoading(true);
    api.get(`/listings/${id}`)
      .then((res) => setListing(res.data))
      .catch((error) => {
        toast.error(extractErrorMessage(error, 'İlan yüklenemedi.'));
        navigate('/');
      })
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleApply = async () => {
    if (!isAuthenticated) {
      toast('Başvurmak için önce giriş yapmalısın.', { icon: '🔒' });
      navigate('/giris', { state: { from: `/ilan/${id}` } });
      return;
    }
    setApplying(true);
    try {
      await api.post(`/applications/listing/${id}`, { message: applyMessage || null });
      toast.success('Başvurun gönderildi! İlan sahibi kabul ederse sohbet açılacak.');
      setApplyOpen(false);
      setApplyMessage('');
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Başvuru gönderilemedi.'));
    } finally {
      setApplying(false);
    }
  };

  if (loading || !listing) return <Spinner label="İlan yükleniyor..." />;

  const isOwner = user?.id === listing.owner.id;
  const isMonthly = listing.type !== 'ESYA';

  return (
    <main className="mx-auto max-w-5xl px-4 pb-32 sm:px-6 md:pb-16">
      <Helmet>
        <title>{`${listing.title} - Homyy`}</title>
        <meta name="description" content={`${listing.district}, ${listing.city} konumunda ${listing.type === 'EV_ARKADASI' ? 'ev arkadaşı' : 'kiralık ev/oda'}. ${listing.description.substring(0, 150)}...`} />
      </Helmet>

      <div className="pt-6">
        <span className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-muted">
          {LISTING_TYPE_LABELS[listing.type]}
        </span>
        <h1 className="mt-3 text-2xl font-bold sm:text-3xl">{listing.title}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" /> {listing.district}, {listing.city}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="h-4 w-4" /> Bu ilan bugün {listing.todayViewCount} kez görüntülendi
          </span>
          <span>{formatDate(listing.createdAt)}</span>
        </div>
      </div>

      <ImageCarousel
        photos={listing.photoUrls}
        alt={listing.title}
        className="mt-6 aspect-[16/10] rounded-xl2"
      />

      <div className="mt-8 grid gap-10 md:grid-cols-[1fr_340px]">
        <section>
          {/* Facts */}
          {(listing.roomCount || listing.sizeSquareMeters || listing.furnished != null) && (
            <div className="flex flex-wrap gap-4 border-b border-line pb-6 text-sm">
              {listing.roomCount != null && (
                <span className="flex items-center gap-1.5">
                  <BedDouble className="h-4 w-4 text-muted" /> {listing.roomCount}+1
                </span>
              )}
              {listing.sizeSquareMeters != null && (
                <span className="flex items-center gap-1.5">
                  <Ruler className="h-4 w-4 text-muted" /> {listing.sizeSquareMeters} m²
                </span>
              )}
              {listing.furnished != null && (
                <span className="flex items-center gap-1.5">
                  <Sofa className="h-4 w-4 text-muted" /> {listing.furnished ? 'Eşyalı' : 'Eşyasız'}
                </span>
              )}
            </div>
          )}

          <h2 className="mt-6 text-lg font-semibold">Açıklama</h2>
          <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-ink">
            {listing.description}
          </p>

          {/* Owner card */}
          <Link
            to={`/profil/${listing.owner.id}`}
            className="mt-8 flex items-center gap-4 rounded-xl2 border border-line p-4 transition hover:shadow-card"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink text-lg font-bold text-white">
              {listing.owner.fullName.charAt(0)}
            </div>
            <div className="flex-1">
              <p className="font-semibold">{listing.owner.fullName}</p>
              <p className="text-xs text-muted">{ROLE_LABELS[listing.owner.role]}</p>
            </div>
            {listing.owner.reviewCount > 0 && (
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-ink text-ink" />
                <span className="font-semibold">{listing.owner.averageRating.toFixed(1)}</span>
                <span className="text-muted">({listing.owner.reviewCount})</span>
              </div>
            )}
          </Link>
        </section>

        {/* Desktop price/apply card */}
        <aside className="hidden md:block">
          <div className="sticky top-24 rounded-xl2 border border-line p-6 shadow-card">
            <p className="text-2xl font-bold">
              {formatPrice(listing.price)}
              {isMonthly && <span className="text-base font-normal text-muted"> / ay</span>}
            </p>
            {isOwner ? (
              <p className="mt-4 rounded-lg bg-surface p-3 text-sm text-muted">
                Bu senin ilanın. Gelen başvuruları "Başvurular" sayfasından yönetebilirsin.
              </p>
            ) : (
              <>
                {applyOpen && (
                  <textarea
                    value={applyMessage}
                    onChange={(e) => setApplyMessage(e.target.value)}
                    maxLength={1000}
                    rows={4}
                    placeholder="İlan sahibine kısa bir mesaj yaz (isteğe bağlı)..."
                    className="input mt-4 resize-none"
                  />
                )}
                <button
                  onClick={applyOpen ? handleApply : () => setApplyOpen(true)}
                  className="btn-primary mt-4 w-full"
                  disabled={applying}
                >
                  {applying ? 'Gönderiliyor...' : applyOpen ? 'Başvuruyu Gönder' : 'Başvur'}
                </button>
                <p className="mt-3 text-center text-xs text-muted">
                  İlan sahibi kabul ederse aranızda sohbet açılır.
                </p>
              </>
            )}
          </div>
        </aside>
      </div>

      {/* Mobile sticky bottom bar (Airbnb style) */}
      {!isOwner && (
        <div className="fixed inset-x-0 bottom-14 z-30 border-t border-line bg-white px-4 py-3 md:hidden">
          <div className="flex items-center justify-between gap-4">
            <p className="text-lg font-bold">
              {formatPrice(listing.price)}
              {isMonthly && <span className="text-sm font-normal text-muted"> / ay</span>}
            </p>
            <button onClick={applyOpen ? handleApply : () => setApplyOpen(true)}
                    className="btn-primary flex-1 max-w-[200px]" disabled={applying}>
              {applying ? 'Gönderiliyor...' : applyOpen ? 'Gönder' : 'Başvur'}
            </button>
          </div>
          {applyOpen && (
            <textarea
              value={applyMessage}
              onChange={(e) => setApplyMessage(e.target.value)}
              maxLength={1000}
              rows={2}
              placeholder="Kısa bir mesaj yaz (isteğe bağlı)..."
              className="input mt-3 resize-none"
            />
          )}
        </div>
      )}
    </main>
  );
}
