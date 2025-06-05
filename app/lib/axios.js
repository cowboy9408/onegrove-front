import axios from "axios";
import { useAuthStore } from "../store/auth";

const getBaseURL = () => {
  if (typeof window === "undefined") {
    // 서버 사이드: fallback to production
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
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const response = await axios.post("/api/auth/refresh");
        const newAccessToken = response.data.accessToken;
        useAuthStore.getState().setAccessToken(newAccessToken);
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return _axios(originalRequest);
      } catch (refreshError) {
        useAuthStore.getState().removeAccessToken();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default _axios;