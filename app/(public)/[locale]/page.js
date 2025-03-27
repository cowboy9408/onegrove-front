import { useTranslations } from "next-intl";

export default function MainPage() {
  const t = useTranslations();
  return <h1>{t("mainPage.title")}</h1>;
}
