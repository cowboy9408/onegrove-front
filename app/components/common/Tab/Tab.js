"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Tab({ tabData }) {

  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlSearchParams = new URLSearchParams(searchParams.toString());

  if (router.isFallback) {
    <h1>Data is loading</h1>;
  }

  const activeTab = (tabValue) => {
    const currentTab = urlSearchParams.get("tab");
    return currentTab ? tabValue === currentTab : tabValue === tabData[0]?.value;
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
    <section className="tab-wrap" id={"tab-wrap"}>
      <div className="tab-menu-area">
        {/* PC */}
        <div className="tab-pc">
          {tabData?.map((tab, id) => (
            <div
              role="button"
              key={id}
              className={`tab-button ${activeTab(tab?.value) ? "tab-active" : ""}`}
              onClick={() => onTabClick(tab)}
            >
              <span className="tab-txt">{tab?.title}</span>
            </div>
          ))}
        </div>

        {/* Mobile */}
        <div className="tab-mo">
          {tabData?.map((tab, id) => (
            <div
              role="button"
              key={`${id}-mo`}
              className={`tab-button ${activeTab(tab?.value) ? "tab-active" : ""}`}
              onClick={() => onTabClick(tab)}
            >
              <span className="tab-txt">{tab?.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="tab-content ">
        {tabData?.map((tab, index) => (
          <div
            key={index}
            id={tab?.value}
            className={`${activeTab(tab?.value) ? "active" : "inactive"}  `}
          >
            <div>{tab?.contents}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
