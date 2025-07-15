import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import _axios from "../lib/axios";
import { 
  handleLogin, 
  handleLogout, 
  getAccessToken as getBridgeAccessToken,
  checkAuthStatus 
} from "../lib/authBridge";
import { isNativeApp } from "../lib/nativeBridge";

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
      setAccessToken: async (token, userId) => {
        if (!token) return;
        
        set({ accessToken: token });
        
        // 네이티브 앱에서는 브릿지를 통해 토큰 저장
        if (isNativeApp()) {
          try {
            await handleLogin(token, userId);
          } catch (error) {
            console.error("Failed to save token via bridge:", error);
          }
        }
      },
      getAccessToken: async () => {
        let token = get().accessToken;
        
        // 네이티브 앱에서는 브릿지를 통해 토큰 가져오기
        if (isNativeApp()) {
          try {
            const bridgeToken = await getBridgeAccessToken();
            if (bridgeToken && bridgeToken !== token) {
              token = bridgeToken;
              set({ accessToken: token });
            }
          } catch (error) {
            console.error("Failed to get token via bridge:", error);
          }
        }

        if (token && isExpired(token)) {
          try {
            const response = await _axios.post("/api/v1/auth/refresh");
            const newToken = response.data.accessToken;
            set({ accessToken: newToken });
            
            // 네이티브 앱에서는 새 토큰을 브릿지로 저장
            if (isNativeApp()) {
              try {
                await handleLogin(newToken);
              } catch (error) {
                console.error("Failed to save refreshed token via bridge:", error);
              }
            }
            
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
      removeAccessToken: async () => {
        set({ accessToken: null, userInfo: null }); // userInfo도 제거
        
        // 네이티브 앱에서는 브릿지를 통해 토큰 삭제
        if (isNativeApp()) {
          try {
            await handleLogout();
          } catch (error) {
            console.error("Failed to logout via bridge:", error);
          }
        }
        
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
      
      // 브릿지 통신 상태 확인
      checkBridgeAuthStatus: async () => {
        if (!isNativeApp()) return null;
        
        try {
          const status = await checkAuthStatus();
          return status;
        } catch (error) {
          console.error("Failed to check bridge auth status:", error);
          return null;
        }
      },
      
      // 브릿지와 로컬 스토어 동기화
      syncWithBridge: async () => {
        if (!isNativeApp()) return;
        
        try {
          const bridgeToken = await getBridgeAccessToken();
          const localToken = get().accessToken;
          
          if (bridgeToken && bridgeToken !== localToken) {
            // 브릿지에 토큰이 있지만 로컬과 다르면 브릿지 토큰 사용
            set({ accessToken: bridgeToken });
          } else if (!bridgeToken && localToken) {
            // 로컬에만 토큰이 있으면 브릿지에 저장
            await handleLogin(localToken);
          }
        } catch (error) {
          console.error("Failed to sync with bridge:", error);
        }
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
