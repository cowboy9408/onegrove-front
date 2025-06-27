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
        set({ accessToken: null, userInfo: null }); // userInfo도 제거
        try {
          _axios.post("/api/v1/auth/invalidate-refresh");
        } catch (error) {
          console.error(error);
        }
      },

      userInfo: null, // 사용자 정보 저장 필드 추가
      setUserInfo: (info) => {
        set({ userInfo: info });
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
    }
  )
);