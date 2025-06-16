"use client";

import useLoginModal from "@/app/hooks/useLoginModal";
import { useAuthStore } from "@/app/store/auth";
import { useEffect } from "react";

export default function LoginPage() {
  const { showLoginModal } = useLoginModal();
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);

  useEffect(() => {
    if (!hasHydrated) return;

    if (!accessToken) {
      showLoginModal();
    }
  }, [hasHydrated, accessToken, showLoginModal]);

  return (
    <div className="pt-[200px] bg-themeBlack min-h-[calc(100vh-320px)]">
      <button type="button" onClick={removeAccessToken}>
        removeAccessToken
      </button>
      <button type="button" onClick={showLoginModal}>
        modal button
      </button>
    </div>
  );
}
