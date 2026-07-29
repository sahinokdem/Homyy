import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import HomePage from './pages/HomePage.jsx';
import ListingDetailPage from './pages/ListingDetailPage.jsx';
import CreateListingPage from './pages/CreateListingPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import ApplicationsPage from './pages/ApplicationsPage.jsx';
import ChatPage from './pages/ChatPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import KVKKPage from './pages/KVKKPage.jsx';
import TermsPage from './pages/TermsPage.jsx';

export default function App() {
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ilan/:id" element={<ListingDetailPage />} />
        <Route path="/giris" element={<LoginPage />} />
        <Route path="/kayit" element={<RegisterPage />} />
        <Route path="/profil/:userId" element={<ProfilePage />} />
        <Route path="/kvkk" element={<KVKKPage />} />
        <Route path="/kullanici-sozlesmesi" element={<TermsPage />} />
        <Route
          path="/ilan-ver"
          element={<ProtectedRoute><CreateListingPage /></ProtectedRoute>}
        />
        <Route
          path="/basvurular"
          element={<ProtectedRoute><ApplicationsPage /></ProtectedRoute>}
        />
        <Route
          path="/mesajlar"
          element={<ProtectedRoute><ChatPage /></ProtectedRoute>}
        />
        <Route
          path="/mesajlar/:roomId"
          element={<ProtectedRoute><ChatPage /></ProtectedRoute>}
        />
        <Route
          path="*"
          element={
            <div className="py-24 text-center">
              <p className="text-6xl font-extrabold text-brand">404</p>
              <p className="mt-3 text-muted">Aradığınız sayfa bulunamadı.</p>
            </div>
          }
        />
      </Routes>
    </div>
  );
}
