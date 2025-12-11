// src/api/restClient.ts
import axios from "axios";

const restClient = axios.create({
  baseURL: import.meta.env.VITE_REST_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor to include the access token
restClient.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Optional: Add a response interceptor for refresh token logic or error handling
// For refresh token, we'll implement it more robustly in AuthContext

export default restClient;
