"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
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
    <section className="tab-wrap mx-auto px-[20px] gap-[32px] mt-[60px] xl:mt-[80px] xl:max-w-[1760px] xl:gap-[28px] box-border" id={"tab-wrap"}>
      <div className="tab-menu-area">

        <div className="tab-title w-full flex flex-row text-center">
          {tabData?.map((tab, id) => (
            <div
              role="button"
              key={id}
              className={`tab-button w-full h-[34px] leading-[28px] xl:h-[68px] xl:leading-[68px] ${activeTab(tab?.value) ? "border-b-[3px] xl:border-b-[4px] border-themeBlack" : "border-b border-themeGrayCC"}`}
              onClick={() => onTabClick(tab)}
            >
              <span className={`tab-txt text-[12px] xl:text-[24px] ${activeTab(tab?.value) ? "text-themeBlack font-bold" : "text-themeGrayCC font-semibold"}`}>{tab?.title}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="tab-content mt-[16px] xl:mt-[120px]">
        {tabData?.map((tab, index) => (
          <div
            key={index}
            id={tab?.value}
            className={`${activeTab(tab?.value) ? "active" : "hidden"} flex flex-col xl:flex-row`}
          >
            <div className="overflow-hidden">
              <Image
                src={tab?.map}
                width={716}
                height={470}
                className="w-full xl:w-[716px] h-auto"
                alt={""}
              />
            </div>
            <div className="overflow-hidden pt-[24px] xl:pt-[80px] xl:pl-[104px] flex flex-col gap-[40px]">
              {tab?.contents?.map((content, idx) => (
                <div key={idx} className="flex gap-[8px] xl:gap-[20px]">
                  <div
                    className={`w-[50px] h-[50px] xl:w-[76px] xl:h-[76px] shrink-0 rounded-full flex items-center justify-center text-[12px] xl:text-[16px] font-bold text-white`}
                    style={{backgroundColor: content?.badgeColor}}
                  >
                    { (index === 1 || index === 2) && content?.badge ? (
                      <>
                        <Image
                          src={content?.badge}
                          width={36}
                          height={36}
                          className={` ${index === 2 ? "w-[24px] xl:w-[40px]" : "w-[22px]xl:w-[36px]"}  h-auto`}
                          alt={""}
                        />
                      </>
                    ) : (
                      <>{content?.badge}</>
                    )}</div>
                  <div className="flex flex-col justify-center">
                    <div className="font-bold text-[14px] xl:text-[24px] text-[#3C3A34]">{content?.title}</div>
                    <div className="text-[14px] xl:text-[24px] text-themeGray82">{content?.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
