import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

import type { SessionUser } from '../types/auth';

type LoginResult =
  | { ok: true; user: SessionUser }
  | { ok: false; error: string };

interface StoredSession {
  token: string;
  user: SessionUser;
}

interface AuthValue {
  user: SessionUser | null;
  token: string | null;
  loading: boolean;
  login: (identifier: string, password: string) => Promise<LoginResult>;
  logout: () => void;
}

const AuthContext = createContext<AuthValue | null>(null);
const SESSION_KEY = 'cafalana.session.v2';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function clearStoredSession() {
  try {
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Browser storage may be unavailable; in-memory logout still works.
  }
}

function isSessionUser(value: unknown): value is SessionUser {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.name === 'string' &&
    typeof candidate.email === 'string' &&
    ['admin', 'manager', 'owner'].includes(String(candidate.role))
  );
}

function readSession(): StoredSession | null {
  try {
    window.sessionStorage.removeItem('cafalana.demo.session');
    window.sessionStorage.removeItem('cafalana.session.v1');
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<StoredSession>;
    if (typeof parsed.token !== 'string' || !isSessionUser(parsed.user)) {
      clearStoredSession();
      return null;
    }

    return { token: parsed.token, user: parsed.user };
  } catch {
    clearStoredSession();
    return null;
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<StoredSession | null>(readSession);
  const [loading, setLoading] = useState(true);

  const sessionToken = session?.token;

  // Validasi token tersimpan ke backend saat website dibuka kembali.
  useEffect(() => {
    if (!sessionToken) {
      setLoading(false);
      return;
    }

    let active = true;

    const validateSession = async () => {
      try {
        const response = await fetch(`${API_URL}/api/auth/me`, {
          headers: {
            Authorization: `Bearer ${sessionToken}`
          }
        });
        const result = await response.json().catch(() => null);

        if (!response.ok || result?.ok !== true || !isSessionUser(result.user)) {
          clearStoredSession();
          if (active) setSession(null);
          return;
        }

        if (active) {
          const updatedSession = { token: sessionToken, user: result.user };
          window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(updatedSession));
          setSession(updatedSession);
        }
      } catch {
        clearStoredSession();
        if (active) setSession(null);
      } finally {
        if (active) setLoading(false);
      }
    };

    void validateSession();

    return () => {
      active = false;
    };
  }, [sessionToken]);

  const login = useCallback(
    async (identifier: string, password: string): Promise<LoginResult> => {
      try {
        const response = await fetch(`${API_URL}/api/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ identifier, password })
        });

        const result = await response.json().catch(() => null);
        if (
          !response.ok ||
          result?.ok !== true ||
          typeof result?.token !== 'string' ||
          !isSessionUser(result.user)
        ) {
          return {
            ok: false,
            error: result?.error || 'Login gagal. Silakan coba kembali.'
          };
        }

        const nextSession: StoredSession = {
          token: result.token,
          user: result.user
        };

        window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession));
        setSession(nextSession);
        setLoading(false);

        return { ok: true, user: nextSession.user };
      } catch {
        return {
          ok: false,
          error: 'Backend tidak terhubung. Pastikan server berjalan di port 3001.'
        };
      }
    },
    []
  );

  const logout = useCallback(() => {
    clearStoredSession();
    setSession(null);
    setLoading(false);
  }, []);

  const value = useMemo(
    () => ({
      user: session?.user ?? null,
      token: session?.token ?? null,
      loading,
      login,
      logout
    }),
    [session, loading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
