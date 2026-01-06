import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<'home' | 'admin'>('home');
  const { user } = useAuth();

  const handleNavigate = (page: 'home' | 'admin') => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (currentPage === 'admin') {
      if (user) {
        return <AdminDashboard />;
      } else {
        return <AdminLogin onLoginSuccess={() => setCurrentPage('admin')} />;
      }
    }
    return <Home />;
  };

  return (
    <div className="min-h-screen flex flex-col">
      {currentPage !== 'admin' || user ? (
        <>
          <Header onNavigate={handleNavigate} currentPage={currentPage} />
          <main className="flex-1 pt-16">{renderPage()}</main>
          <Footer />
        </>
      ) : (
        <main className="flex-1">{renderPage()}</main>
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
