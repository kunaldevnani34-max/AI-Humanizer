import axios from "axios";

const configuredBaseURL =
  import.meta.env.VITE_API_URL?.trim() || "http://localhost:5000/api";
const normalizedBaseURL = configuredBaseURL.replace(/\/+$/, "");
const baseURL = /\/api$/i.test(normalizedBaseURL)
  ? normalizedBaseURL
  : `${normalizedBaseURL}/api`;

export const axiosInstance = axios.create({
  baseURL,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Handle expired or invalid cookie sessions.
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && error.config) {
      const isAuthBootstrapOrSubmission =
        /\/auth\/(login|register|me)(?:\?|$)/.test(
          error.config.url || ""
        );

      if (!isAuthBootstrapOrSubmission) {
        window.dispatchEvent(new Event("auth:unauthorized"));
      }
    }
    return Promise.reject(error);
  }
);
