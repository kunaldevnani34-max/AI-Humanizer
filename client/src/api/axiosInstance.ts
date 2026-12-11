import axios from "axios";

const configuredBaseURL =
  import.meta.env.VITE_API_URL?.trim() || "http://localhost:5000/api";
const normalizedBaseURL = configuredBaseURL.replace(/\/+$/, "");
const baseURL = /\/api$/i.test(normalizedBaseURL)
  ? normalizedBaseURL
  : `${normalizedBaseURL}/api`;

console.log('🔗 API Base URL:', baseURL); // Debug log to see what URL is being used

export const axiosInstance = axios.create({
  baseURL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Add token to requests if available
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle 401 errors (token expired/invalid)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.config) {
      const authorization = error.config.headers?.Authorization;
      const sentToken =
        typeof authorization === "string" && authorization.startsWith("Bearer ")
          ? authorization.slice(7).trim()
          : null;
      const currentToken = localStorage.getItem("token");
      const isCredentialSubmission = /\/auth\/(login|register)(?:\?|$)/.test(
        error.config.url || ""
      );

      // An older in-flight request must not erase a newer login token. A 401
      // from a failed login attempt also must not sign out an existing user.
      if (
        sentToken &&
        sentToken === currentToken &&
        !isCredentialSubmission
      ) {
        localStorage.removeItem("token");
        window.dispatchEvent(new Event("auth:unauthorized"));
      }
    }
    return Promise.reject(error);
  }
);
