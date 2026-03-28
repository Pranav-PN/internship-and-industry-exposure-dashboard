import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const normalizeUser = (user) => ({
    ...user,
    id: user?.id || user?._id,
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    if (storedUser && token) {
      setUser(normalizeUser(JSON.parse(storedUser)));
    }
    setLoading(false);
  }, []);

  const persistUser = (authData) => {
    localStorage.setItem("token", authData.token);
    const normalizedUser = normalizeUser(authData.user);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    setUser(normalizedUser);
    return normalizedUser;
  };

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    return persistUser(data);
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    return persistUser(data);
  };

  const updateUser = async (updates) => {
    const { data } = await api.put("/auth/update", updates);
    const normalizedUser = normalizeUser(data.user);
    localStorage.setItem("user", JSON.stringify(normalizedUser));
    setUser(normalizedUser);
    return normalizedUser;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, updateUser, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
