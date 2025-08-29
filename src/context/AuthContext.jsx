import { createContext, useContext, useState, useEffect } from "react";
import { authAPI } from "../api";

const AuthContext = createContext(null);

// Custom hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  // user ni xavfsiz o‘qish
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem("user");
      if (!savedUser || savedUser === "undefined" || savedUser === "null") return null;
      return JSON.parse(savedUser);
    } catch {
      return null;
    }
  });

  const [accessToken, setAccessToken] = useState(() => {
    const saved = localStorage.getItem("accessToken");
    if (!saved || saved === "undefined" || saved === "null") return null;
    return saved;
  });

  const [refreshToken, setRefreshToken] = useState(() => {
    const saved = localStorage.getItem("refreshToken");
    if (!saved || saved === "undefined" || saved === "null") return null;
    return saved;
  });

  const [loading, setLoading] = useState(true);

  // Initial auth check
  useEffect(() => {
    const initAuth = async () => {
      if (accessToken && user) {
        try {
          const response = await authAPI.getProfile(accessToken); // token bilan profilni olish
          setUser(response.data);
          localStorage.setItem("user", JSON.stringify(response.data));
        } catch {
          logout();
        }
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  // Login
  const login = async (credentials) => {
    try {
      const response = await authAPI.login(credentials);
      const data = response.data;

      // Backend formatiga moslash
      const access = data.access || data.token || null;
      const refresh = data.refresh || null;

      let userData = data.user || {
        username: data.username,
        email: data.email || "",
        id: data.id || null,
      };

      setAccessToken(access);
      setRefreshToken(refresh);
      setUser(userData);

      localStorage.setItem("accessToken", access);
      localStorage.setItem("refreshToken", refresh);
      localStorage.setItem("user", JSON.stringify(userData));

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Login failed",
      };
    }
  };

  // Register
  const register = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Registration failed",
      };
    }
  };

  // Logout
  const logout = () => {
    setAccessToken(null);
    setRefreshToken(null);
    setUser(null);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        refreshToken,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!accessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
