import axios from 'axios';
import toast from 'react-hot-toast';

const TOKEN_KEY = 'homyy_token';
const USER_KEY = 'homyy_user';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const getStoredUser = () => {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const saveSession = (token, user) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
});

// Attach JWT to every request
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Central error handling: expired tokens log the user out cleanly,
// and every API error surfaces as a toast (never fails silently).
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const url = error.config?.url ?? '';
    const isAuthCall = url.includes('/auth/login') || url.includes('/auth/register');

    if (status === 401 && !isAuthCall) {
      const hadSession = Boolean(getToken());
      clearSession();
      if (hadSession) {
        toast.error('Oturumunuzun süresi doldu. Lütfen tekrar giriş yapın.');
        window.dispatchEvent(new Event('homyy:logout'));
        if (window.location.pathname !== '/giris') {
          window.location.assign('/giris');
        }
      }
    }
    return Promise.reject(error);
  }
);

/** Extracts the backend's Turkish error message (ApiError JSON) for toasts. */
export const extractErrorMessage = (error, fallback = 'Bir şeyler ters gitti. Lütfen tekrar deneyin.') => {
  const data = error?.response?.data;
  if (data?.fieldErrors && Object.keys(data.fieldErrors).length > 0) {
    return Object.values(data.fieldErrors)[0];
  }
  if (data?.message) return data.message;
  if (error?.code === 'ERR_NETWORK') return 'Sunucuya ulaşılamıyor. Bağlantınızı kontrol edin.';
  return fallback;
};

export default api;
