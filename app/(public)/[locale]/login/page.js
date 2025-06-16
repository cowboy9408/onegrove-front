"use client";

import useLoginModal from "@/app/hooks/useLoginModal";
import { useAuthStore } from "@/app/store/auth";
import { useEffect } from "react";
import usePwModal from "@/app/hooks/usePwModal";

export default function LoginPage() {
  const { showLoginModal } = useLoginModal();
  const { showPwChangeModal } = usePwModal();
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);

  useEffect(() => {
    if (!hasHydrated) return;

    if (!accessToken) {
      showLoginModal();
      showPwChangeModal();
    }
  }, [hasHydrated, accessToken, showLoginModal, showPwChangeModal]);

  return (
    <div className="pt-[200px] bg-themeBlack min-h-[calc(100vh-320px)]">
      <button type="button" onClick={removeAccessToken}>
        removeAccessToken
      </button>
      <button type="button" onClick={showLoginModal}>
        modal button
      </button>
      <button type="button" onClick={showPwChangeModal}>
        modal button
      </button>
    </div>
  );
}
