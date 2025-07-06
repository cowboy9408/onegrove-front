import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import _axios from "../lib/axios";

function isExpired(token) {
  if (!token) return true;

  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const currentTime = Math.floor(Date.now() / 1000);
    return payload.exp < currentTime;
  } catch (error) {
    return true; // If parsing fails, consider the token expired
  }
}

export const useAuthStore = create(
  persist(
    (set, get) => ({
      accessToken: null,
      setAccessToken: (token) => {
        if (!token) return;
        set({ accessToken: token });
      },
      getAccessToken: async () => {
        const token = get().accessToken;

        if (token && isExpired(token)) {
          try {
            const response = await _axios.post("/api/v1/auth/refresh");
            const newToken = response.data.accessToken;
            set({ accessToken: newToken });
            return newToken;
          } catch (error) {
            console.error("Failed to refresh token:", error);
            set({ accessToken: null });
            return null; // 토큰 갱신 실패 시 null 반환
          }
        } else {
          return token;
        }
      },
      removeAccessToken: () => {
        set({ accessToken: null, userInfo: null }); // userInfo도 제거
        try {
          _axios.post("/api/v1/auth/invalidate-refresh").catch((error) => {
            console.error("Failed to invalidate refresh token:", error);
          });
        } catch (error) {
          console.error("Error in removeAccessToken:", error);
        }
        
        // 로그아웃 시 홈페이지로 리다이렉트
        // if (typeof window !== 'undefined') {
        //   window.location.href = '/work';
        // }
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
    },
  ),
);
