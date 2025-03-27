import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations();
  return (
    <footer
      style={{
        position: "fixed",
        bottom: "0px",
        height: "50px",
        width: "100%",
        padding: "10px 30px",
        borderTop: "1px solid green",
      }}
    >
      <div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>{t("footer.logo")}</h3>
            <ul style={{ listStyle: "none" }}>
              <li>
                <Link href="/about">{t("footer.menu.about")}</Link>
              </li>
              <li>
                <Link href="/contact">{t("footer.menu.contact")}</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
