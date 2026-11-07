import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "/api";

export const api = axios.create({
  baseURL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para injetar o Token JWT automaticamente
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("auto_auth_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Interceptor para tratamento de resposta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Se não for rota de login, desloga o usuário expirado
      if (!window.location.pathname.includes("/login")) {
        localStorage.removeItem("auto_auth_token");
        localStorage.removeItem("auto_auth_user");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);
