import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../api/authApi";
import type { LoginPayload, RegisterPayload, User } from "../types/auth";

interface AuthContextValue {
  user: User | null;
  isAuthLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const sessionVersion = useRef(0);

  useEffect(() => {
    let active = true;
    const initialSessionVersion = sessionVersion.current;
    window.localStorage.removeItem("token");
    getCurrentUser()
      .then((res) => {
        if (active && sessionVersion.current === initialSessionVersion) {
          setUser(res.user);
        }
      })
      .catch(() => {
        if (active && sessionVersion.current === initialSessionVersion) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setIsAuthLoading(false);
      });

    const handleUnauthorized = () => setUser(null);
    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      active = false;
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, []);

  const login = async (payload: LoginPayload) => {
    const res = await loginUser(payload);
    sessionVersion.current += 1;
    setUser(res.user);
  };

  const register = async (payload: RegisterPayload) => {
    const res = await registerUser(payload);
    sessionVersion.current += 1;
    setUser(res.user);
  };

  const logout = async () => {
    sessionVersion.current += 1;
    setUser(null);
    await logoutUser();
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthLoading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
