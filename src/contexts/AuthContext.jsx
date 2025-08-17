import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/supabase';

const AuthContext = createContext({});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Set a timeout to prevent loading state from getting stuck
    const loadingTimeout = setTimeout(() => {
      setLoading(false);
    }, 3000);

    // Check for existing session
    const checkUser = async () => {
      try {
        const { data } = await authService.getCurrentUser();
        setUser(data?.user || null);
      } catch (error) {

        setUser(null);
      } finally {
        clearTimeout(loadingTimeout);
        setLoading(false);
      }
    };

    checkUser();

    // Handle User Session - Subscribe to auth state changes
    const unsubscribe = authService.onAuthStateChange((event, session) => {
      setUser(session?.user || null);
      clearTimeout(loadingTimeout);
      setLoading(false);
    });

    return () => {
      clearTimeout(loadingTimeout);
      unsubscribe();
    };
  }, []);

  const signUp = async (email, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const { data, error } = await authService.signUp(email, password);
      
      if (error) {
        setError(error.message);
        return { success: false, error: error.message };
      }
      
      return { success: true, data };
    } catch (error) {
      const errorMessage = error.message || 'An error occurred during sign up';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email, password) => {
    setLoading(true);
    setError(null);
    
    try {
      // Demo fallback for testing
      if (email === 'demo@example.com' && password === 'demo123') {
        const demoUser = { email: 'demo@example.com', id: 'demo-user-id' };
        setUser(demoUser);
        return { success: true, data: { user: demoUser } };
      }
      
      const { data, error } = await authService.signIn(email, password);
      
      if (error) {
        setError(error.message);
        return { success: false, error: error.message };
      }
      
      return { success: true, data };
    } catch (error) {
      const errorMessage = error.message || 'An error occurred during sign in';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const { error } = await authService.signOut();
      
      if (error) {
        setError(error.message);
        return { success: false, error: error.message };
      } else {
        setUser(null);
        return { success: true };
      }
    } catch (error) {
      const errorMessage = error.message || 'An error occurred during sign out';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    user,
    loading,
    error,
    signUp,
    signIn,
    signOut,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};