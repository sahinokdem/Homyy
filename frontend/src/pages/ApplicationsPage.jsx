import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, X, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';
import Spinner from '../components/Spinner.jsx';
import { APPLICATION_STATUS_LABELS, formatDate } from '../api/format.js';

const STATUS_STYLES = {
  BEKLEMEDE: 'bg-amber-50 text-amber-700',
  KABUL_EDILDI: 'bg-emerald-50 text-emerald-700',
  REDDEDILDI: 'bg-red-50 text-red-600',
};

function StatusBadge({ status }) {
  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${STATUS_STYLES[status]}`}>
      {APPLICATION_STATUS_LABELS[status]}
    </span>
  );
}

export default function ApplicationsPage() {
  const [tab, setTab] = useState('received');
  const [received, setReceived] = useState([]);
  const [sent, setSent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actingId, setActingId] = useState(null);

  const load = useCallback(() => {
    setLoading(true);
    Promise.all([api.get('/applications/received'), api.get('/applications/sent')])
      .then(([receivedRes, sentRes]) => {
        setReceived(receivedRes.data);
        setSent(sentRes.data);
      })
      .catch((error) => toast.error(extractErrorMessage(error, 'Başvurular yüklenemedi.')))
      .finally(() => setLoading(false));
  }, []);

  useEffect(load, [load]);

  const respond = async (id, action) => {
    setActingId(id);
    try {
      await api.patch(`/applications/${id}/${action}`);
      toast.success(
        action === 'accept'
          ? 'Başvuru kabul edildi. Sohbet odası açıldı!'
          : 'Başvuru reddedildi.'
      );
      load();
    } catch (error) {
      toast.error(extractErrorMessage(error, 'İşlem tamamlanamadı.'));
    } finally {
      setActingId(null);
    }
  };

  if (loading) return <Spinner label="Başvurular yükleniyor..." />;

  const list = tab === 'received' ? received : sent;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold">Başvurular</h1>

      <div className="mt-6 flex gap-2">
        {[
          ['received', `Gelen (${received.length})`],
          ['sent', `Gönderdiğim (${sent.length})`],
        ].map(([value, label]) => (
          <button
            key={value}
            onClick={() => setTab(value)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              tab === value ? 'bg-ink text-white' : 'bg-surface text-muted hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-semibold">
            {tab === 'received' ? 'Henüz başvuru almadın' : 'Henüz başvuru yapmadın'}
          </p>
          <p className="mt-1 text-sm text-muted">
            {tab === 'received'
              ? 'İlanlarına başvuru geldiğinde burada görünecek.'
              : 'Beğendiğin bir ilana "Başvur" diyerek başlayabilirsin.'}
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {list.map((app) => (
            <li key={app.id} className="rounded-xl2 border border-line p-5 transition hover:shadow-card">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link to={`/ilan/${app.listingId}`} className="font-semibold hover:underline">
                    {app.listingTitle}
                  </Link>
                  <p className="mt-1 text-sm text-muted">
                    {tab === 'received' ? (
                      <>Başvuran: <Link to={`/profil/${app.applicantId}`} className="font-medium text-ink hover:underline">{app.applicantName}</Link></>
                    ) : (
                      <>İlan sahibi: <Link to={`/profil/${app.ownerId}`} className="font-medium text-ink hover:underline">{app.ownerName}</Link></>
                    )}
                    {' · '}{formatDate(app.createdAt)}
                  </p>
                </div>
                <StatusBadge status={app.status} />
              </div>

              {app.message && (
                <p className="mt-3 rounded-lg bg-surface p-3 text-sm text-ink">"{app.message}"</p>
              )}

              <div className="mt-4 flex flex-wrap gap-2">
                {tab === 'received' && app.status === 'BEKLEMEDE' && (
                  <>
                    <button
                      onClick={() => respond(app.id, 'accept')}
                      disabled={actingId === app.id}
                      className="btn-primary !px-4 !py-2"
                    >
                      <Check className="h-4 w-4" /> Kabul Et
                    </button>
                    <button
                      onClick={() => respond(app.id, 'reject')}
                      disabled={actingId === app.id}
                      className="btn-secondary !px-4 !py-2"
                    >
                      <X className="h-4 w-4" /> Reddet
                    </button>
                  </>
                )}
                {app.status === 'KABUL_EDILDI' && app.chatRoomId && (
                  <Link to={`/mesajlar/${app.chatRoomId}`} className="btn-secondary !px-4 !py-2">
                    <MessageCircle className="h-4 w-4" /> Sohbete Git
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
