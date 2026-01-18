import api from "../libs/axios";

interface LoginParams {
  username: string;
  password: string;
}

export interface User {
  email: string;
  firstName: string;
}

export const authService = {
  login: async ({
    username,
    password,
  }: LoginParams) => {
    return await api.post(
      "/auth/login",
      {
        username,
        password,
      }
    );
  },
  getUser:
    async (): Promise<User | null> => {
      try {
        return (
          await api.get("/auth/me")
        ).data;
      } catch (error) {
        throw error as string;
      }
    },
};
