import { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // MOCK LOGIC ENABLED IF SUPABASE IS NOT CONFIGURED YET
  const isMock = import.meta.env.VITE_SUPABASE_URL?.includes('your-supabase-project');

  useEffect(() => {
    const getSession = async () => {
      if (isMock) {
        // If mock, check localStorage
        const mockUser = localStorage.getItem('mockUser');
        if (mockUser) setUser(JSON.parse(mockUser));
        setLoading(false);
        return;
      }

      try {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
      } catch (err) {
        console.warn('Supabase session fetch failed. Proceeding without auth state.');
      }
      setLoading(false);
    };

    getSession();

    if (!isMock) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null);
        setLoading(false);
      });
      return () => subscription.unsubscribe();
    }
  }, [isMock]);

  const signInWithEmail = async (email, password) => {
    if (isMock) {
      const mockU = { email, user_metadata: { first_name: email.split('@')[0] }, id: 'mock123' };
      setUser(mockU);
      localStorage.setItem('mockUser', JSON.stringify(mockU));
      return { user: mockU };
    }
    
    // Logica de prevencion de duplicados mediante Supabase Identity Linking configurado
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  };

  const signInWithGoogle = async () => {
    if (isMock) {
      const mockU = { email: 'google.user@mock.com', user_metadata: { first_name: 'Google' }, id: 'mock456' };
      setUser(mockU);
      localStorage.setItem('mockUser', JSON.stringify(mockU));
      return { user: mockU };
    }

    const { data, error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { queryParams: { prompt: 'consent' } } });
    if (error) throw error;
    return data;
  };

  const signUpWithEmail = async (email, password, firstName) => {
    if (isMock) {
      const mockU = { email, user_metadata: { first_name: firstName }, id: 'mock123' };
      setUser(mockU);
      localStorage.setItem('mockUser', JSON.stringify(mockU));
      return { user: mockU };
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
        }
      }
    });
    if (error) throw error;
    return data;
  };

  const signOut = async () => {
    if (isMock) {
      setUser(null);
      localStorage.removeItem('mockUser');
      return;
    }
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{ user, signInWithEmail, signInWithGoogle, signUpWithEmail, signOut, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
