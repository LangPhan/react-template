import axios from "axios";

let isRefreshing = false;
let queue: ((
  token: string | null
) => void)[] = [];

export const refreshToken =
  async (): Promise<string | null> => {
    if (isRefreshing) {
      return new Promise<string | null>(
        (resolve) => queue.push(resolve)
      );
    }

    isRefreshing = true;

    try {
      // Create a separate axios instance to avoid circular dependency
      const refreshApi = axios.create({
        baseURL:
          "https://dummyjson.com",
        timeout: 10000,
      });

      const res = await refreshApi.post(
        "/auth/refresh",
        {
          refreshToken:
            localStorage.getItem(
              "refreshToken"
            ),
        }
      );

      const newAccessToken =
        res.data.accessToken;
      const newRefreshToken =
        res.data.refreshToken;

      localStorage.setItem(
        "accessToken",
        newAccessToken
      );
      localStorage.setItem(
        "refreshToken",
        newRefreshToken
      );

      // Resolve all queued requests with the new token
      queue.forEach((cb) =>
        cb(newAccessToken)
      );
      queue = [];

      return newAccessToken;
    } catch {
      // If refresh fails, resolve all queued requests with null
      queue.forEach((cb) => cb(null));
      queue = [];

      // Clear tokens from localStorage
      localStorage.removeItem(
        "accessToken"
      );
      localStorage.removeItem(
        "refreshToken"
      );

      return null;
    } finally {
      isRefreshing = false;
    }
  };
