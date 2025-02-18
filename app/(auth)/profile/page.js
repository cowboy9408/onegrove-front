"use client";

import _axios from "@/app/lib/axios";

export default function ProfilePage() {
  function handleClick() {
    _axios.get("/api/hello");
  }
  return (
    <>
      <h1>Profile</h1>
      <button onClick={handleClick}>click!</button>
      <p>refresh token 갱신 확인용</p>
    </>
  );
}
