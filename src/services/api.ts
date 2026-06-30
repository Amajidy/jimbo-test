import axios from "axios";
import { LocalStorageApi } from "./localstorage";

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL
});

api.interceptors.request.use((config) => {
  const token = LocalStorageApi.getLocalStorage('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;