import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Send, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import Spinner from '../components/Spinner.jsx';
import { formatTime } from '../api/format.js';

const POLL_INTERVAL_MS = 5000;

export default function ChatPage() {
  const { roomId } = useParams();
  const { user } = useAuth();

  const [rooms, setRooms] = useState([]);
  const [roomsLoading, setRoomsLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    api.get('/chats')
      .then((res) => setRooms(res.data))
      .catch((error) => toast.error(extractErrorMessage(error, 'Sohbetler yüklenemedi.')))
      .finally(() => setRoomsLoading(false));
  }, []);

  // Load + poll messages for the open room
  useEffect(() => {
    if (!roomId) return;
    let cancelled = false;

    const fetchMessages = (showSpinner) => {
      if (showSpinner) setMessagesLoading(true);
      api.get(`/chats/${roomId}/messages`)
        .then((res) => !cancelled && setMessages(res.data))
        .catch((error) => {
          if (showSpinner) toast.error(extractErrorMessage(error, 'Mesajlar yüklenemedi.'));
        })
        .finally(() => showSpinner && !cancelled && setMessagesLoading(false));
    };

    fetchMessages(true);
    const timer = setInterval(() => fetchMessages(false), POLL_INTERVAL_MS);
    return () => { cancelled = true; clearInterval(timer); };
  }, [roomId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const sendMessage = async (e) => {
    e.preventDefault();
    const content = draft.trim();
    if (!content) return;
    setSending(true);
    try {
      const res = await api.post(`/chats/${roomId}/messages`, { content });
      setMessages((prev) => [...prev, res.data]);
      setDraft('');
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Mesaj gönderilemedi.'));
    } finally {
      setSending(false);
    }
  };

  const activeRoom = rooms.find((r) => String(r.id) === String(roomId));

  if (roomsLoading) return <Spinner label="Sohbetler yükleniyor..." />;

  return (
    <main className="mx-auto grid max-w-5xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[280px_1fr]">
      {/* Room list */}
      <aside className={`${roomId ? 'hidden md:block' : ''}`}>
        <h1 className="text-xl font-bold">Mesajlar</h1>
        {rooms.length === 0 ? (
          <p className="mt-4 text-sm text-muted">
            Henüz sohbetin yok. Bir başvuru kabul edildiğinde sohbet burada açılır.
          </p>
        ) : (
          <ul className="mt-4 space-y-1">
            {rooms.map((room) => (
              <li key={room.id}>
                <Link
                  to={`/mesajlar/${room.id}`}
                  className={`block rounded-xl p-3 transition hover:bg-surface ${
                    String(room.id) === String(roomId) ? 'bg-surface' : ''
                  }`}
                >
                  <p className="text-sm font-semibold">{room.otherUserName}</p>
                  <p className="mt-0.5 line-clamp-1 text-xs text-muted">{room.listingTitle}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </aside>

      {/* Conversation */}
      {roomId ? (
        <section className="flex h-[70vh] flex-col rounded-xl2 border border-line">
          <header className="border-b border-line p-4">
            <p className="font-semibold">{activeRoom?.otherUserName ?? 'Sohbet'}</p>
            {activeRoom && (
              <Link to={`/ilan/${activeRoom.listingId}`} className="text-xs text-muted hover:underline">
                {activeRoom.listingTitle}
              </Link>
            )}
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messagesLoading ? (
              <Spinner label="Mesajlar yükleniyor..." />
            ) : messages.length === 0 ? (
              <p className="py-10 text-center text-sm text-muted">
                İlk mesajı göndererek sohbeti başlat.
              </p>
            ) : (
              messages.map((message) => {
                const mine = message.senderId === user.id;
                return (
                  <div key={message.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm ${
                        mine ? 'rounded-br-md bg-brand text-white' : 'rounded-bl-md bg-surface text-ink'
                      }`}
                    >
                      <p className="whitespace-pre-line break-words">{message.content}</p>
                      <p className={`mt-1 text-right text-[10px] ${mine ? 'text-white/70' : 'text-muted'}`}>
                        {formatTime(message.sentAt)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-line p-3">
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={2000}
              placeholder="Mesajını yaz..."
              className="input !py-2.5"
              aria-label="Mesaj"
            />
            <button
              type="submit"
              disabled={sending || !draft.trim()}
              className="rounded-full bg-brand p-3 text-white transition hover:bg-brand-dark disabled:opacity-50"
              aria-label="Gönder"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      ) : (
        <section className="hidden flex-col items-center justify-center gap-3 rounded-xl2 border border-dashed border-line py-24 text-muted md:flex">
          <MessageCircle className="h-10 w-10" />
          <p className="text-sm">Bir sohbet seçerek mesajlaşmaya başla.</p>
        </section>
      )}
    </main>
  );
}
