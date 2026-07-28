import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { extractErrorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.post('/auth/login', form);
      login(res.data.token, res.data.user);
      toast.success(`Tekrar hoş geldin, ${res.data.user.fullName.split(' ')[0]}!`);
      navigate(location.state?.from ?? '/', { replace: true });
    } catch (error) {
      toast.error(extractErrorMessage(error, 'Giriş yapılamadı.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-2xl font-bold">Giriş Yap</h1>
      <p className="mt-1 text-sm text-muted">Homyy hesabınla devam et.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="label">E-posta</label>
          <input
            id="email" type="email" required className="input"
            placeholder="ornek@universite.edu.tr"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="password" className="label">Şifre</label>
          <input
            id="password" type="password" required className="input"
            placeholder="••••••"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>
        <button type="submit" className="btn-primary w-full" disabled={submitting}>
          {submitting ? 'Giriş yapılıyor...' : 'Giriş Yap'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        Hesabın yok mu?{' '}
        <Link to="/kayit" className="font-semibold text-brand hover:underline">Kayıt ol</Link>
      </p>
    </main>
  );
}
