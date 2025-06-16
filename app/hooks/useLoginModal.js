import { useContext } from "react";
import { LoginModalContext } from "../context/LoginModalContext";

export default function useLoginModal() {
  const context = useContext(LoginModalContext);
  if (!context) {
    throw new Error("useLoginModal must be used within LoginModalContext");
  }
  return context;
}
