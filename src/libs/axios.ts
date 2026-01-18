import axios from "axios";
import { refreshToken } from "./refreshToken";

const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(
      "accessToken"
    );
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  }
);

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;

    if (
      err.response?.status === 401 &&
      !original._retry
    ) {
      original._retry = true;

      const newToken =
        await refreshToken();

      if (!newToken) {
        // If refresh failed, redirect to login or handle authentication failure
        return Promise.reject(err);
      }

      original.headers.Authorization = `Bearer ${newToken}`;
      return api(original);
    }

    console.log(err);

    return Promise.reject(
      err.response.data.message
    );
  }
);
export default api;
