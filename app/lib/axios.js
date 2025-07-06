import axios from "axios";
import { useAuthStore } from "../store/auth";

const getBaseURL = () => {
  if (typeof window === "undefined") {
    return "https://front-api.onegrove.kr";
  }

  const host = window.location.host;

  if (host.includes("localhost") || host.includes("front-dev.onegrove.kr")) {
    return "https://frontapi-dev.onegrove.kr";
  }

  return "https://front-api.onegrove.kr";
};

const _axios = axios.create({
  baseURL: getBaseURL(),
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// 요청 인터셉터
_axios.interceptors.request.use(
  (config) => {
    const accessToken = useAuthStore.getState().accessToken;
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// 응답 인터셉터
_axios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    // 401 오류이고 아직 재시도하지 않았으며, refresh 요청이 아닌 경우에만 토큰 갱신 시도
    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/auth/refresh')) {
      originalRequest._retry = true;
      
      try {
        const response = await _axios.post("/api/v1/auth/refresh");
        const newAccessToken = response.data.accessToken;
        
        if (newAccessToken) {
          useAuthStore.getState().setAccessToken(newAccessToken);
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return _axios(originalRequest);
        } else {
          throw new Error('No access token received');
        }
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError);
        useAuthStore.getState().removeAccessToken();
        
        // 토큰 갱신 실패 시 홈페이지로 리다이렉트
        // auth 폴더의 페이지들은 클라이언트 사이드에서 LoginModal로 처리됨
        if (typeof window !== 'undefined') {
          // 현재 페이지가 auth 폴더가 아니고 /work가 아닌 경우에만 홈페이지로 리다이렉트
          if (!window.location.pathname.includes('/work/') && window.location.pathname !== '/work') {
            window.location.href = '/work';
          }
        }
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  },
);

export default _axios;
