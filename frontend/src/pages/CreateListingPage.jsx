import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Users, Sofa } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';
import PhotoUpload from '../components/PhotoUpload.jsx';

const TYPES = [
  { value: 'EV_ODA', label: 'Ev / Oda Müsait', description: 'Kiralık ev veya oda yayınla', icon: Home },
  { value: 'EV_ARKADASI', label: 'Ev Arkadaşı Aranıyor', description: 'Evine ev arkadaşı bul', icon: Users },
  { value: 'ESYA', label: 'Eşya İlanı', description: 'İkinci el eşyanı sat', icon: Sofa },
];

const initialForm = {
  type: 'EV_ODA', title: '', description: '', price: '',
  city: '', district: '', roomCount: '', sizeSquareMeters: '', furnished: '',
};

export default function CreateListingPage() {
  const [form, setForm] = useState(initialForm);
  const [photoUrls, setPhotoUrls] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });
  const isHousing = form.type !== 'ESYA';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (photoUrls.length === 0) {
      toast.error('En az bir fotoğraf eklemelisin.');
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        type: form.type,
        title: form.title,
        description: form.description,
        price: Number(form.price),
        city: form.city,
        district: form.district,
        roomCount: isHousing && form.roomCount ? Number(form.roomCount) : null,
        sizeSquareMeters: isHousing && form.sizeSquareMeters ? Number(form.sizeSquareMeters) : null,
        furnished: isHousing && form.furnished !== '' ? form.furnished === 'true' : null,
        photoUrls,
      };
      const res = await api.post('/listings', payload);
      toast.success('İlanın yayınlandı!');
      navigate(`/ilan/${res.data.id}`);
    } catch (error) {
      toast.error(extractErrorMessage(error, 'İlan yayınlanamadı.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold">İlan Ver</h1>
      <p className="mt-1 text-sm text-muted">Üç adımda ilanını yayınla: kategori, detaylar, fotoğraflar.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        {/* Category */}
        <section>
          <h2 className="mb-3 font-semibold">Kategori</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {TYPES.map(({ value, label, description, icon: Icon }) => {
              const active = form.type === value;
              return (
                <button
                  key={value} type="button"
                  onClick={() => setForm({ ...form, type: value })}
                  className={`rounded-xl border-2 p-4 text-left transition ${
                    active ? 'border-ink bg-surface' : 'border-line hover:border-muted'
                  }`}
                  aria-pressed={active}
                >
                  <Icon className={`h-6 w-6 ${active ? 'text-brand' : 'text-muted'}`} />
                  <p className="mt-2 text-sm font-semibold">{label}</p>
                  <p className="mt-0.5 text-xs text-muted">{description}</p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Details */}
        <section className="space-y-4">
          <h2 className="font-semibold">Detaylar</h2>
          <div>
            <label htmlFor="title" className="label">Başlık</label>
            <input id="title" required minLength={5} maxLength={150} className="input"
                   placeholder="Örn: Kadıköy'de metroya yakın eşyalı 2+1"
                   value={form.title} onChange={set('title')} />
          </div>
          <div>
            <label htmlFor="description" className="label">Açıklama</label>
            <textarea id="description" required minLength={20} maxLength={4000} rows={6}
                      className="input resize-none"
                      placeholder="İlanını detaylıca anlat: konum, durum, koşullar..."
                      value={form.description} onChange={set('description')} />
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="price" className="label">{isHousing ? 'Aylık Kira (TL)' : 'Fiyat (TL)'}</label>
              <input id="price" type="number" min="0" required className="input"
                     placeholder="15000" value={form.price} onChange={set('price')} />
            </div>
            <div>
              <label htmlFor="city" className="label">Şehir</label>
              <input id="city" required className="input" placeholder="İstanbul"
                     value={form.city} onChange={set('city')} />
            </div>
            <div>
              <label htmlFor="district" className="label">İlçe</label>
              <input id="district" required className="input" placeholder="Kadıköy"
                     value={form.district} onChange={set('district')} />
            </div>
          </div>

          {isHousing && (
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="roomCount" className="label">Oda Sayısı <span className="text-muted">(ist. bağlı)</span></label>
                <input id="roomCount" type="number" min="1" max="10" className="input"
                       placeholder="2" value={form.roomCount} onChange={set('roomCount')} />
              </div>
              <div>
                <label htmlFor="size" className="label">m² <span className="text-muted">(ist. bağlı)</span></label>
                <input id="size" type="number" min="1" className="input"
                       placeholder="85" value={form.sizeSquareMeters} onChange={set('sizeSquareMeters')} />
              </div>
              <div>
                <label htmlFor="furnished" className="label">Eşya Durumu</label>
                <select id="furnished" className="input" value={form.furnished} onChange={set('furnished')}>
                  <option value="">Belirtme</option>
                  <option value="true">Eşyalı</option>
                  <option value="false">Eşyasız</option>
                </select>
              </div>
            </div>
          )}
        </section>

        {/* Photos — same shared component & endpoint for all 3 categories */}
        <section>
          <h2 className="mb-3 font-semibold">Fotoğraflar</h2>
          <PhotoUpload photoUrls={photoUrls} onChange={setPhotoUrls} />
        </section>

        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? 'Yayınlanıyor...' : 'İlanı Yayınla'}
        </button>
      </form>
    </main>
  );
}
