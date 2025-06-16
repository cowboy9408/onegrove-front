import { useContext } from "react";
import { Pw30DaysChangeModalContext } from "../context/Pw30DaysChangeModalContext";

export default function usePw30DaysModal() {
  const context = useContext(Pw30DaysChangeModalContext);
  if (!context) {
    throw new Error(
      "usePw30DaysModal must be used within Pw30DaysChangeModalContext",
    );
  }
  return context;
}
