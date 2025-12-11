    // src/context/AuthContext.tsx
    import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
    import { jwtDecode } from 'jwt-decode';
    import restClient from '@/api/restClient'; // Use alias
    import { AxiosError } from 'axios';

    interface User {
      id: string;
      username: string;
      email: string;
      roles: string[];
    }

    interface AuthContextType {
      user: User | null;
      accessToken: string | null;
      refreshToken: string | null;
      isAuthenticated: boolean;
      login: (email: string, password: string) => Promise<void>;
      logout: () => void;
      loading: boolean;
    }

    const AuthContext = createContext<AuthContextType | undefined>(undefined);

    export const AuthProvider: React.FC<{ children: ReactNode }> = ({
      children,
    }) => {
      const [user, setUser] = useState<User | null>(null);
      const [accessToken, setAccessToken] = useState<string | null>(null);
      const [refreshToken, setRefreshToken] = useState<string | null>(null);
      const [loading, setLoading] = useState<boolean>(true); // To manage initial load

      const isAuthenticated = !!accessToken;

      // Function to parse token and set user data
      const parseAndSetUser = useCallback((token: string) => {
        try {
          const decoded: any = jwtDecode(token);
          setUser({
            id: decoded.userId,
            username: decoded.username,
            email: decoded.email, // If email is in token
            roles: decoded.roles,
          });
          return decoded;
        } catch (error) {
          console.error("Failed to decode token:", error);
          setUser(null);
          return null;
        }
      }, []);

      // Load tokens from localStorage on initial mount
      useEffect(() => {
        const storedAccessToken = localStorage.getItem("accessToken");
        const storedRefreshToken = localStorage.getItem("refreshToken");

        if (storedAccessToken && storedRefreshToken) {
          const decoded = parseAndSetUser(storedAccessToken);
          if (decoded && decoded.exp * 1000 > Date.now()) {
            // Access token is still valid
            setAccessToken(storedAccessToken);
            setRefreshToken(storedRefreshToken);
          } else {
            // Access token expired, try refresh
            setRefreshToken(storedRefreshToken); // Set refresh token, try refreshing
          }
        }
        setLoading(false);
      }, [parseAndSetUser]);

      // Effect to handle access token state and refresh
      useEffect(() => {
        let refreshInterval: NodeJS.Timeout;

        if (accessToken && refreshToken) {
          const decoded: any = jwtDecode(accessToken);
          const expiresAt = decoded.exp * 1000;
          const timeLeft = expiresAt - Date.now();

          // Refresh token if access token is about to expire (e.g., 5 minutes before)
          // For simplicity, let's try to refresh when it's already expired or very close.
          // A more robust solution would be to trigger refresh a few minutes before expiry.
          const refreshThreshold = 5 * 60 * 1000; // 5 minutes

          // If token is valid, set up an interval to check for expiry
          if (timeLeft > refreshThreshold) {
            refreshInterval = setTimeout(async () => {
              await refreshAccessToken();
            }, timeLeft - refreshThreshold); // Refresh 5 minutes before expiry
          } else if (timeLeft <= refreshThreshold && timeLeft > 0) {
            // Token expiring soon
            refreshAccessToken();
          } else if (timeLeft <= 0) {
            // Token already expired
            refreshAccessToken();
          }
        } else if (refreshToken && !accessToken && !loading) {
          // Only refresh token exists, but no access token
          refreshAccessToken();
        }

        return () => {
          if (refreshInterval) clearTimeout(refreshInterval);
        };
      }, [accessToken, refreshToken, loading]); // Dependencies ensure this runs when tokens change

      const refreshAccessToken = useCallback(async () => {
        if (!refreshToken) {
          console.log("No refresh token available. Logging out.");
          logout();
          return;
        }

        try {
          console.log("Attempting to refresh token...");
          const response = await restClient.post("/auth/refresh-token", {
            refreshToken,
          });
          const newAccessToken = response.data.accessToken;

          localStorage.setItem("accessToken", newAccessToken);
          setAccessToken(newAccessToken);
          parseAndSetUser(newAccessToken); // Update user info from new token
          console.log("Access token refreshed successfully.");
        } catch (error) {
          console.error("Failed to refresh access token:", error);
          logout(); // If refresh fails, log out
        }
      }, [refreshToken, parseAndSetUser]);

      const login = useCallback(
        async (email: string, password: string) => {
          try {
            setLoading(true);
            const response = await restClient.post("/auth/login", {
              email,
              password,
            });
            const { accessToken, refreshToken, user: userData } = response.data;

            localStorage.setItem("accessToken", accessToken);
            localStorage.setItem("refreshToken", refreshToken);

            setAccessToken(accessToken);
            setRefreshToken(refreshToken);
            parseAndSetUser(accessToken); // Decode and set user from new access token
            setLoading(false);
          } catch (error: any) {
            console.error("Login failed:", error);
            setLoading(false);
            if (axios.isAxiosError(error) && error.response) {
              throw new Error(error.response.data.message || "Login failed.");
            }
            throw new Error("An unexpected error occurred during login.");
          }
        },
        [parseAndSetUser]
      );

      const logout = useCallback(async () => {
        setLoading(true);
        if (refreshToken) {
          try {
            await restClient.post("/auth/logout", { refreshToken });
            console.log("Successfully logged out from backend.");
          } catch (error) {
            console.error(
              "Logout failed on backend (might be already revoked):",
              error
            );
          }
        }
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        setAccessToken(null);
        setRefreshToken(null);
        setUser(null);
        setLoading(false);
      }, [refreshToken]);

      const value = {
        user,
        accessToken,
        refreshToken,
        isAuthenticated,
        login,
        logout,
        loading,
      };

      return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
      );
    };

    export const useAuth = () => {
      const context = useContext(AuthContext);
      if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
      }
      return context;
    };