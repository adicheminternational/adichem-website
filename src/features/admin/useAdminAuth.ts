import { useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { checkIsCmsAdmin } from "../../shared/lib/cms";
import { getSupabase, isSupabaseConfigured } from "../../shared/lib/supabase";

export type AdminAuthState = {
  loading: boolean;
  configured: boolean;
  session: Session | null;
  user: User | null;
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
};

export function useAdminAuth(): AdminAuthState {
  const configured = isSupabaseConfigured();
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    const sync = async (next: Session | null) => {
      setSession(next);
      if (!next?.user) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }
      const admin = await checkIsCmsAdmin(next.user.id);
      if (!cancelled) {
        setIsAdmin(admin);
        setLoading(false);
      }
    };

    void supabase.auth.getSession().then(({ data }) => sync(data.session));

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setLoading(true);
      void sync(next);
    });

    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    const supabase = getSupabase();
    if (!supabase) return "Supabase is not configured";
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return error?.message ?? null;
  };

  const signOut = async () => {
    const supabase = getSupabase();
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  return {
    loading,
    configured,
    session,
    user: session?.user ?? null,
    isAdmin,
    signIn,
    signOut,
  };
}
