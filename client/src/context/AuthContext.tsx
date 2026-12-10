import {
  createContext,
  useContext,
  useEffect,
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

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem("token");
    if (!token) {
      setIsAuthLoading(false);
    } else {
      getCurrentUser()
        .then((res) => {
          // Ignore a response for an old session if the user logged in again
          // while the initial session check was still in flight.
          if (active && localStorage.getItem("token") === token) {
            setUser(res.user);
          }
        })
        .catch(() => {
          if (active && localStorage.getItem("token") === token) {
            setUser(null);
            localStorage.removeItem("token");
          }
        })
        .finally(() => {
          if (active) setIsAuthLoading(false);
        });
    }

    const handleUnauthorized = () => setUser(null);
    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      active = false;
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, []);

  const login = async (payload: LoginPayload) => {
    const res = await loginUser(payload);
    setUser(res.user);
  };

  const register = async (payload: RegisterPayload) => {
    const res = await registerUser(payload);
    setUser(res.user);
  };

  const logout = async () => {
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
