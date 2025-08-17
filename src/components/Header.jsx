import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import AuthModal from './AuthModal';

const Header = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user, signOut, isAuthenticated, loading } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <header className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center">
          <div className="logo">
            <h1 className="text-3xl font-bold">🌌 Cosmic Event Tracker</h1>
            <p className="text-blue-200 text-sm mt-1">Near-Earth Objects & Space Events</p>
          </div>
          
          <nav>
            <div className="auth-section">
              {isAuthenticated ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm">
                    Welcome, {user?.email || 'User'}
                  </span>
                  <button 
                    onClick={handleLogout} 
                    disabled={loading}
                    className="btn btn-secondary disabled:opacity-50"
                  >
                    {loading ? 'Signing out...' : 'Logout'}
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setShowAuthModal(true)} 
                  className="btn btn-primary"
                >
                  Login
                </button>
              )}
            </div>
          </nav>
        </div>
      </div>

      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </header>
  );
};

export default Header;