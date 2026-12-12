import { createContext, useCallback, useEffect, useState } from "react";
import authApi from "../api/authApi";

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      const response = await authApi.getProfile();
      setUser(response.user || null);
      return response.user || null;
    } catch {
      setUser(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = async (userData) => authApi.register(userData);

  const login = async (credentials) => {
    const response = await authApi.login(credentials);
    setUser(response.user || null);
    return response;
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
    }
  };

  useEffect(() => {
    checkAuth();
    const handleExpired = () => setUser(null);
    window.addEventListener("querypilot:auth-expired", handleExpired);
    return () => window.removeEventListener("querypilot:auth-expired", handleExpired);
  }, [checkAuth]);

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
