import axios from "axios";
import { getStoredUser, logoutClientSession } from "@/lib/auth";

// Create axios instance with default config
export const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL || "https://daherserver-zgmy.onrender.com",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const googleClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL || "https://daherserver-zgmy.onrender.com",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const invoiceClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL || "https://paynet-1.onrender.com",
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
invoiceClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers?.set("Authorization", `Bearer ${token}`);
    }

    return config;
  },
  (error) => Promise.reject(error),
);



// Response interceptor
invoiceClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // Handle unauthorized access
      logoutClientSession({ broadcast: true });
      window.location.href = "/Daher.Net/#/login";
    }

    return Promise.reject(error);
  },
);

apiClient.interceptors.request.use(config => {
  if (["/api/unitDebt", "/api/unitDebt/pay", "/api/mtn/recharge", "/api/syriatel/recharge"].includes(config.url || "")) {
    const token = getStoredUser()?.unitToken;
    if (token) config.headers.set("Authorization", "Bearer " + token);
  }
  return config;
});
export default apiClient;
