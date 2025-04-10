"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
export default function Tab({ tabData }) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlSearchParams = new URLSearchParams(searchParams.toString());

  const activeTab = (tabValue) => {
    const currentTab = urlSearchParams.get("tab");
    return currentTab
      ? tabValue === currentTab
      : tabValue === tabData[0]?.value;
  };

  const onTabClick = (tab) => {
    // 탭에 link가 있을 경우 페이지 이동
    if (tab?.link) {
      if (tab?.external) {
        if (typeof window !== "undefined") {
          window.open(tab?.link, "_blank");
        }
      } else {
        // window 선언 문제...
        // window.location.href = tab?.link;
        router.push(tab?.link);
      }
      return;
    }

    const contentEle = document.getElementById("tab-wrap");
    urlSearchParams.delete("tab");
    urlSearchParams.set("tab", tab?.value);
    const search = urlSearchParams.toString();
    const query = search ? `?${search}` : "";
    const result = `${pathname}${query}`;
    window.history.pushState(null, "", result);
    window.scrollTo({
      top: contentEle?.getBoundingClientRect().top + window.scrollY - 300,
      behavior: "smooth",
    });
  };

  if (!tabData) return;
  return (
    <section className="tab-wrap mx-auto px-[20px] gap-[32px] mt-[32px] xl:mt-[80px] xl:max-w-[1760px] xl:gap-[28px] box-border" id={"tab-wrap"}>
      <div className="tab-menu-area">

        <div className="tab-title w-full flex flex-row text-center">
          {tabData?.map((tab, id) => (
            <div
              role="button"
              key={id}
              className={`tab-button w-full h-[68px] leading-[68px] ${activeTab(tab?.value) ? "border-b-[4px] border-themeBlack" : "border-b border-themeGrayCC"}`}
              onClick={() => onTabClick(tab)}
            >
              <span className={`tab-txt text-[24px] ${activeTab(tab?.value) ? "text-themeBlack font-bold" : "text-themeGrayCC font-semibold"}`}>{tab?.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="tab-content ">
        {tabData?.map((tab, index) => (
          <div
            key={index}
            id={tab?.value}
            className={`${activeTab(tab?.value) ? "active" : "hidden"}  `}
          >
            <div>{tab?.contents}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
