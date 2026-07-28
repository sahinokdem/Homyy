import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Home, MessageCircle, Inbox, PlusCircle, LogOut, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Çıkış yapıldı. Görüşmek üzere!');
    navigate('/');
  };

  const navItem =
    'flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-ink transition hover:bg-surface';

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-1 text-brand">
          <Home className="h-7 w-7" strokeWidth={2.5} />
          <span className="text-xl font-extrabold tracking-tight">homyy</span>
          <span className="ml-1 text-[11px] font-bold text-gray-500 bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-full tracking-wider mt-1">İYTE</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {isAuthenticated ? (
            <>
              <NavLink to="/ilan-ver" className={navItem}>
                <PlusCircle className="h-4 w-4" /> İlan Ver
              </NavLink>
              <NavLink to="/basvurular" className={navItem}>
                <Inbox className="h-4 w-4" /> Başvurular
              </NavLink>
              <NavLink to="/mesajlar" className={navItem}>
                <MessageCircle className="h-4 w-4" /> Mesajlar
              </NavLink>
              <NavLink to={`/profil/${user.id}`} className={navItem}>
                <User className="h-4 w-4" /> {user.fullName.split(' ')[0]}
              </NavLink>
              <button onClick={handleLogout} className={navItem} aria-label="Çıkış yap">
                <LogOut className="h-4 w-4" /> Çıkış
              </button>
            </>
          ) : (
            <>
              <NavLink to="/giris" className={navItem}>Giriş Yap</NavLink>
              <NavLink
                to="/kayit"
                className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark"
              >
                Kayıt Ol
              </NavLink>
            </>
          )}
        </nav>
      </div>

      {/* Mobile bottom tab bar (Airbnb style) */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-line bg-white py-2 md:hidden">
        <NavLink to="/" className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] text-muted [&.active]:text-brand">
          <Home className="h-5 w-5" /> Keşfet
        </NavLink>
        {isAuthenticated ? (
          <>
            <NavLink to="/ilan-ver" className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] text-muted [&.active]:text-brand">
              <PlusCircle className="h-5 w-5" /> İlan Ver
            </NavLink>
            <NavLink to="/basvurular" className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] text-muted [&.active]:text-brand">
              <Inbox className="h-5 w-5" /> Başvurular
            </NavLink>
            <NavLink to="/mesajlar" className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] text-muted [&.active]:text-brand">
              <MessageCircle className="h-5 w-5" /> Mesajlar
            </NavLink>
          </>
        ) : (
          <NavLink to="/giris" className="flex flex-col items-center gap-0.5 px-3 py-1 text-[11px] text-muted [&.active]:text-brand">
            <User className="h-5 w-5" /> Giriş
          </NavLink>
        )}
      </nav>
    </header>
  );
}
