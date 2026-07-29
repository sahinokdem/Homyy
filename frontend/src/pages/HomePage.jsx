import { useEffect, useState } from 'react';
import { Search, Home, Users, Sofa, LayoutGrid } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';
import ListingCard from '../components/ListingCard.jsx';
import Spinner from '../components/Spinner.jsx';

const CATEGORIES = [
  { value: null, label: 'Tümü', icon: LayoutGrid },
  { value: 'EV_ODA', label: 'Ev / Oda Müsait', icon: Home },
  { value: 'EV_ARKADASI', label: 'Ev Arkadaşı Aranıyor', icon: Users },
  { value: 'ESYA', label: 'Eşya İlanı', icon: Sofa },
];

export default function HomePage() {
  const [type, setType] = useState(null);
  const [query, setQuery] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .get('/listings', { params: { type: type ?? undefined, q: query || undefined, page, size: 12 } })
      .then((res) => {
        if (cancelled) return;
        setListings((prev) => (page === 0 ? res.data.content : [...prev, ...res.data.content]));
        setHasMore(!res.data.last);
      })
      .catch((error) => toast.error(extractErrorMessage(error, 'İlanlar yüklenemedi.')))
      .finally(() => !cancelled && setLoading(false));
    return () => { cancelled = true; };
  }, [type, query, page]);

  const selectCategory = (value) => {
    setType(value);
    setPage(0);
  };

  const submitSearch = (e) => {
    e.preventDefault();
    setQuery(searchInput.trim());
    setPage(0);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 sm:px-6">
      <Helmet>
        <title>Homyy - İYTE Öğrenci Ev ve Oda Arkadaşı Platformu</title>
        <meta name="description" content="İYTE öğrencileri için kiralık ev, oda ve ev arkadaşı bulma platformu. Homyy ile güvenle ilan verin veya ev bulun." />
      </Helmet>

      {/* Search bar */}
      <form onSubmit={submitSearch} className="mx-auto mt-6 flex max-w-xl items-center gap-2 rounded-full border border-line px-2 py-1.5 shadow-float transition focus-within:shadow-card">
        <input
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          placeholder="Semt, şehir veya ilan ara..."
          className="flex-1 bg-transparent px-4 py-2 text-sm outline-none placeholder:text-muted"
          aria-label="İlan ara"
        />
        <button type="submit" className="rounded-full bg-brand p-2.5 text-white transition hover:bg-brand-dark" aria-label="Ara">
          <Search className="h-4 w-4" />
        </button>
      </form>

      {/* Category pills */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {CATEGORIES.map(({ value, label, icon: Icon }) => {
          const active = type === value;
          return (
            <button
              key={label}
              onClick={() => selectCategory(value)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
                active
                  ? 'border-ink bg-ink text-white'
                  : 'border-line text-muted hover:border-ink hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {loading && page === 0 ? (
        <Spinner label="İlanlar yükleniyor..." />
      ) : listings.length === 0 ? (
        <div className="py-24 text-center">
          <p className="text-lg font-semibold">Bu aramaya uygun ilan yok</p>
          <p className="mt-1 text-sm text-muted">Filtreleri değiştirerek tekrar deneyin veya ilk ilanı siz verin.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-x-6 gap-y-9 py-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
          {hasMore && (
            <div className="pb-12 text-center">
              <button onClick={() => setPage((p) => p + 1)} className="btn-secondary" disabled={loading}>
                {loading ? 'Yükleniyor...' : 'Daha Fazla Göster'}
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
