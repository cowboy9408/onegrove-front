"use client";

import useLoginModal from "@/app/hooks/useLoginModal";
import usePwModal from "@/app/hooks/usePwModal";
import { useAuthStore } from "@/app/store/auth";
import { useEffect } from "react";
import usePw30DaysModal from "@/app/hooks/usePw30DaysModal";

export default function LoginPage() {
  const { showLoginModal } = useLoginModal();
  const { showPwChangeModal } = usePwModal();
  const { showPw30ChangeModal } = usePw30DaysModal();
  const hasHydrated = useAuthStore((state) => state._hasHydrated);
  const accessToken = useAuthStore((state) => state.accessToken);
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);

  useEffect(() => {
    if (!hasHydrated) return;

    if (!accessToken) {
      showLoginModal();
      showPwChangeModal();
      showPw30ChangeModal();
    }
  }, [
    hasHydrated,
    accessToken,
    showLoginModal,
    showPwChangeModal,
    showPw30ChangeModal,
  ]);

  return (
    <div className="pt-[200px] bg-themeBlack min-h-[calc(100vh-320px)] flex flex-col text-themeWhite">
      <button type="button" onClick={removeAccessToken}>
        removeAccessToken
      </button>
      <button type="button" onClick={showLoginModal}>
        showLoginModal
      </button>
      <button type="button" onClick={showPwChangeModal}>
        showPwChangeModal
      </button>
      <button type="button" onClick={showPw30ChangeModal}>
        showPw30ChangeModal
      </button>
    </div>
  );
}
