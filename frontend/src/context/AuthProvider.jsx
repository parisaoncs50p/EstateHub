import { useEffect, useState } from 'react';
import AuthContext from './AuthContext';
import { supabase } from '../lib/supabase';

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(supabase));

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return undefined;
    }
    let active = true;
    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      if (error) console.error('Supabase session error:', error.message);
      setSession(data?.session ?? null);
      setUser(data?.session?.user ?? null);
      setLoading(false);
    }).catch(error => {
      if (!active) return;
      console.error('Supabase session request failed:', error);
      setSession(null);
      setUser(null);
      setLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setUser(nextSession?.user ?? null);
      setLoading(false);
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const refreshSession = async () => {
    if (!supabase) return null;
    setLoading(true);
    const { data, error } = await supabase.auth.getSession();
    if (error) {
      setLoading(false);
      throw error;
    }
    setSession(data.session ?? null);
    setUser(data.session?.user ?? null);
    setLoading(false);
    return data.session ?? null;
  };

  const logout = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return <AuthContext.Provider value={{ session, user, loading, isLogin: Boolean(session?.user), logout, refreshSession }}>{children}</AuthContext.Provider>;
}
