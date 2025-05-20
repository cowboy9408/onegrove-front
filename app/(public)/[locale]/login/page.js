"use client";
import _axios from "@/app/lib/axios";
import { useAuthStore } from "@/app/store/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const setAccessToken = useAuthStore((state) => state.setAccessToken);

  const handleLogin = async () => {
    const res = await _axios.post("/api/auth/login", {
      email,
      password,
    });

    if (res.statusText === "OK") {
      setAccessToken(res.data.accessToken);
      router.push("/dashboard");
    } else {
      alert("Login failed");
    }
  };

  return (
    <div className="pt-[200px] bg-themeBlack min-h-[calc(100vh-320px)]">
      <div className="flex flex-col gap-[12px] max-w-[600px] mx-auto">
        <h1>Login</h1>
        <div className="flex gap-[12px]">
          <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={handleLogin}>Login</button>
        </div>
          
        <p>test@test.com / 1234 로 로그인 가능합니다</p>
      </div>
    </div>
  );
}
