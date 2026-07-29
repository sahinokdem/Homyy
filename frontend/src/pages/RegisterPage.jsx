import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', confirmPassword: '', role: 'OGRENCI', university: '', phone: '',
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error('Şifreler eşleşmiyor!');
      return;
    }
    setSubmitting(true);
    try {
      const { confirmPassword, ...rest } = form;
      const payload = { ...rest, university: form.university || null, phone: form.phone || null };
      const res = await api.post('/auth/register', payload);
      login(res.data.token, res.data.user);
      toast.success('Hesabın oluşturuldu. Homyy\'ye hoş geldin!');
      navigate('/');
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Kayıt tamamlanamadı.'));
    } finally {
      setSubmitting(false);
    }
  };

  const roleCard = (value, label, description, Icon) => {
    const active = form.role === value;
    return (
      <button
        type="button"
        onClick={() => setForm({ ...form, role: value })}
        className={`flex-1 rounded-xl border-2 p-4 text-left transition ${
          active ? 'border-ink bg-surface' : 'border-line hover:border-muted'
        }`}
        aria-pressed={active}
      >
        <Icon className={`h-6 w-6 ${active ? 'text-brand' : 'text-muted'}`} />
        <p className="mt-2 font-semibold">{label}</p>
        <p className="mt-0.5 text-xs text-muted">{description}</p>
      </button>
    );
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-2xl font-bold">Kayıt Ol</h1>
      <p className="mt-1 text-sm text-muted">Bir dakikada hesabını oluştur.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div className="flex gap-3">
          {roleCard('OGRENCI', 'Öğrenci', 'Ev ara, ilan ver, başvur', GraduationCap)}
          {roleCard('EV_SAHIBI', 'Ev Sahibi', 'Kiralık ilanlarını yayınla', KeyRound)}
        </div>

        <div>
          <label htmlFor="fullName" className="label">Ad Soyad</label>
          <input id="fullName" required className="input" placeholder="Ayşe Yılmaz"
                 value={form.fullName} onChange={set('fullName')} />
        </div>
        <div>
          <label htmlFor="email" className="label">E-posta</label>
          <input id="email" type="email" required className="input"
                 placeholder="ornek@universite.edu.tr"
                 value={form.email} onChange={set('email')} />
        </div>
        <div>
          <label htmlFor="password" className="label">Şifre</label>
          <input id="password" type="password" required minLength={6} className="input"
                 placeholder="En az 6 karakter"
                 value={form.password} onChange={set('password')} />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="label">Şifre (Tekrar)</label>
          <input id="confirmPassword" type="password" required minLength={6} className="input"
                 placeholder="Şifreni tekrar gir"
                 value={form.confirmPassword} onChange={set('confirmPassword')} />
        </div>
        {form.role === 'OGRENCI' && (
          <div>
            <label htmlFor="university" className="label">Üniversite <span className="text-muted">(isteğe bağlı)</span></label>
            <input id="university" className="input" placeholder="İzmir Yüksek Teknoloji Enstitüsü (İYTE)"
                   value={form.university} onChange={set('university')} />
          </div>
        )}
        <div>
          <label htmlFor="phone" className="label">Telefon <span className="text-muted">(isteğe bağlı)</span></label>
          <input id="phone" className="input" placeholder="05xx xxx xx xx"
                 value={form.phone} onChange={set('phone')} />
        </div>

        <div className="flex items-start gap-3 pt-1">
          <input
            id="acceptedTerms"
            type="checkbox"
            required
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-line text-brand
                       accent-brand focus:ring-1 focus:ring-ink"
          />
          <label htmlFor="acceptedTerms" className="cursor-pointer text-sm leading-6 text-muted">
            <Link to="/kullanici-sozlesmesi" target="_blank" className="text-brand hover:underline">
              Kullanıcı Sözleşmesi
            </Link>
            &rsquo;ni ve{' '}
            <Link to="/kvkk" target="_blank" className="text-brand hover:underline">
              KVKK Aydınlatma Metni
            </Link>
            &rsquo;ni okudum, kabul ediyorum.
          </label>
        </div>

        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? 'Hesap oluşturuluyor...' : 'Hesap Oluştur'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Zaten hesabın var mı?{' '}
        <Link to="/giris" className="font-semibold text-brand hover:underline">Giriş yap</Link>
      </p>
    </main>
  );
}
