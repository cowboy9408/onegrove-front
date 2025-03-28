import { Link } from "@/i18n/routing";

export default function Sidebar() {
  const menuItems = [
    { label: "대시보드", href: "/dashboard" },
    { label: "프로필", href: "/profile" },
    { label: "설정", href: "/settings" },
  ];

  return (
    <aside
      style={{
        position: "sticky",
        width: "200px",
        height: "100%",
        backgroundColor: "#333",
      }}
    >
      <nav style={{ display: "flex", flexDirection: "column" }}>
        {menuItems.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
