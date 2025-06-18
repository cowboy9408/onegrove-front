import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import _axios from "../lib/axios";

export const useAuthStore = create(
  persist(
    (set) => ({
      accessToken: null,
      setAccessToken: (token) => {
        if (!token) return;

        set({ accessToken: token });
      },
      removeAccessToken: () => {
        set({ accessToken: null });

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
