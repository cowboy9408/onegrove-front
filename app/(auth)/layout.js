import Header from "../layouts/auth/Header";
import Sidebar from "../layouts/auth/Sidebar";

export default function AuthLayout({ children }) {
  return (
    <div>
      <Header />
      <div style={{ display: "flex" }}>
        <Sidebar />
        <main style={{ flex: 1 }}>{children}</main>
      </div>
    </div>
  );
}
