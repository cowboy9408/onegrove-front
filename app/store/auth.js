import Cookies from "js-cookie";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

const accessToken = "accessToken";

export const useAuthStore = create(
  persist(
    (set) => ({
      accessToken: null,
      setAccessToken: (token) => {
        if (!token) return;

        set({ accessToken: token });

        Cookies.set(accessToken, token, {
          expires: new Date(new Date().getTime() + 15 * 60 * 1000),
          secure: process.env.NODE_ENV === "production",
          sameSite: "strict",
        });
      },
      removeAccessToken: () => {
        set({ accessToken: null });

        Cookies.remove(accessToken, {
          sameSite: "strict",
        });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
