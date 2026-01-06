import { Watch, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
  onNavigate: (page: 'home' | 'admin') => void;
  currentPage: string;
}

export default function Header({ onNavigate, currentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <header className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div
            className="flex items-center space-x-2 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <Watch className="h-8 w-8 text-amber-500 group-hover:text-amber-400 transition-colors" />
            <span className="text-xl font-bold text-white tracking-wider">LUXE STORE</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => onNavigate('home')}
              className={`text-sm font-medium transition-colors ${
                currentPage === 'home' ? 'text-amber-500' : 'text-gray-300 hover:text-white'
              }`}
            >
              Home
            </button>
            <a
              href="#products"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Products
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Contact
            </a>
            {user ? (
              <>
                <button
                  onClick={() => onNavigate('admin')}
                  className={`text-sm font-medium transition-colors ${
                    currentPage === 'admin' ? 'text-amber-500' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Admin Panel
                </button>
                <button
                  onClick={signOut}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => onNavigate('admin')}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                Admin Login
              </button>
            )}
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-t border-white/10">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left text-gray-300 hover:text-white py-2"
            >
              Home
            </button>
            <a
              href="#products"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-300 hover:text-white py-2"
            >
              Products
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-gray-300 hover:text-white py-2"
            >
              Contact
            </a>
            {user ? (
              <>
                <button
                  onClick={() => {
                    onNavigate('admin');
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-300 hover:text-white py-2"
                >
                  Admin Panel
                </button>
                <button
                  onClick={() => {
                    signOut();
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-gray-300 hover:text-white py-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  onNavigate('admin');
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left text-gray-300 hover:text-white py-2"
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
