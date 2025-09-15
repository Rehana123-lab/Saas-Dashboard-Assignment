import React, { createContext, useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(() => localStorage.getItem("mock_token") || null);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));

  useEffect(() => {
    if (token) localStorage.setItem("mock_token", token);
    else localStorage.removeItem("mock_token");
  }, [token]);

  const login = ({ username, password }) => {
    // mock auth: password must be "test123"
    if (password !== "test123") {
      return { success: false, message: "Invalid password. Use test123" };
    }
    const mockToken = "mock-jwt-token";
    setToken(mockToken);
    setUser({ username });
    localStorage.setItem("user", JSON.stringify({ username }));
    return { success: true };
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
