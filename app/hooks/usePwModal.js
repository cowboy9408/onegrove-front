import { useContext } from "react";
import { PwChangeModalContext } from "../context/PwChangeModalContext";

export default function usePwModal() {
  const context = useContext(PwChangeModalContext);
  if (!context) {
    throw new Error("usePwModal must be used within PwChangeModalContext");
  }
  return context;
}
