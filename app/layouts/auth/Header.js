"use client";

import { useAuthStore } from "@/app/store/auth";
import { Link } from "@/i18n/routing";
import { useRouter } from "next/navigation";

export default function Header() {
  const removeAccessToken = useAuthStore((state) => state.removeAccessToken);
  const router = useRouter();

  const handleLogout = () => {
    removeAccessToken();
    router.push("/");
  };

  return (
    <header style={{ height: "36px", borderBottom: "1px solid green" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0px 30px",
          height: "100%",
        }}
      >
        <Link href="/">사용자_화면</Link>
        <button style={{ marginLeft: "20px" }} onClick={handleLogout}>
          로그아웃
        </button>
      </div>
    </header>
  );
}
