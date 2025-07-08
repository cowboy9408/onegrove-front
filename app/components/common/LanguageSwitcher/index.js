"use client";

import { Select } from "antd";
import { usePathname, useRouter } from "@/i18n/routing";
import { useLocale } from "next-intl";
const { Option } = Select;
import "./style.scss";

export default function LanguageSwitcher() {
  const pathname = usePathname(); // 현재 경로 (/about, /en/about 등)
  const router = useRouter();
  const currentLocale = useLocale(); // 현재 로케일 감지

  const handleChange = (value) => {
    router.push(pathname, { locale: value });
  };

  return (
    <Select
      value={currentLocale}
      onChange={handleChange}
      className="headerSwitcher min-w-fit text-center"
      getPopupContainer={() => document.getElementById("switcherselect")}
      suffixIcon={null}
      placement={"bottomRight"}
    >
      <Option value="ko">KR</Option>
      <Option value="en">EN</Option>
    </Select>
  );
}
