import Cookies from "js-cookie";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import _axios from "../lib/axios";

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

        try {
          _axios.post("/api/v1/auth/invalidate-refresh");
        } catch (error) {
          console.error(error);
        }
      },
      initAuth: false,
      setInitAuth: (state) => {
        set({ initAuth: state });
      },
      _hasHydrated: false,
      setHasHydrated: (state) => {
        set({ _hasHydrated: state });
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: (state) => {
        return () => state.setHasHydrated(true);
      },
    },
  ),
);
