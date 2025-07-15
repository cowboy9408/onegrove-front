"use client";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { LoginModal } from "../components/auth/LoginModal";
import { Pw30DaysChangeModal } from "../components/auth/Pw30DaysChangeModal";
import { PwChangeModal } from "../components/auth/PwChangeModal";
import { useAuthStore } from "../store/auth";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }) {
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const getAccessToken = useAuthStore((state) => state.getAccessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);
  const syncWithBridge = useAuthStore((state) => state.syncWithBridge);
  const [showLogin, setShowLogin] = useState(false);
  const [showPwChange, setShowPwChange] = useState(false);
  const [showPw30Change, setShowPw30Change] = useState(false);

  useEffect(() => {
    if (!hasHydrated) return;

    const checkAuth = async () => {
      // 브릿지와 로컬 스토어 동기화
      await syncWithBridge();
      
      const token = await getAccessToken();
      if (!token) {
        setShowLogin(true);
        removeAccessToken();
      }
    };

    checkAuth();
  }, [hasHydrated, getAccessToken, removeAccessToken, syncWithBridge]);

  const handLoginSuccess = ({ warningLogin, isInit }) => {
    // setShowPwChange(isInit);
    // setShowPw30Change(
    //   !isInit && warningLogin && Cookies.get("change7days") !== "true",
    // );
  };

  const handlePwChangeSuccess = () => {
    try {
      removeAccessToken();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AuthContext.Provider value={{}}>
      <LoginModal
        open={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={handLoginSuccess}
      />
      <PwChangeModal
        open={showPwChange}
        onClose={() => setShowPwChange(false)}
        onSuccess={handlePwChangeSuccess}
      />
      <Pw30DaysChangeModal
        open={showPw30Change}
        onClose={() => setShowPw30Change(false)}
        onSuccess={handlePwChangeSuccess}
      />
      {children}
    </AuthContext.Provider>
  );
}
