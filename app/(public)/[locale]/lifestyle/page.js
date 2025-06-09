"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import useSWRInfinite from "swr/infinite";
import _axios from "@/app/lib/axios";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import ListCol4 from "@/app/components/common/ListCol4Api/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useTranslations, useLocale } from "next-intl";
import Nodata from "@/app/components/common/NoData/nodata";
import useSWR from "swr";
import { Input } from "antd";
import { debounce } from "next/dist/server/utils";
import Image from "next/image";
import map from "@images/icon/map.svg";
import searchBlack from "@images/icon/ic-search.svg";
import "./style.scss";

const fetcher = (url) => _axios.get(url).then((res) => res.data || []);
const size = 16;
export default function LifeStylePage() {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [basePath, setBasePath] = useState(null);
  const router = useRouter();
  const [categoryList, setCategoryList] = useState([]);
  const [sort, setSort] = useState(""); // 가나다 "" / 최신등록순 createDt
  const [category, setCategory] = useState(""); // 카테고리 탭
  const [keyword, setKeyword] = useState(""); // 카테고리 탭
  const [sortButton, setSortButton] = useState("");

  const {
    data: lifeStyleApiList,
    size: size,
    setSize,
    isLoading,
    isValidating,
  } = useSWRInfinite(
    (index) =>
      `/api/v1/brand?lang=${currentLocale}&currentPageNo=${index + 1}&category=${category}&order=${sort}&name=${encodeURIComponent(
        keyword.toString(),
      )}`,
    fetcher,
  );

  //카테고리 데이터
  const { data: lifeStyleCategoriesList } = useSWR(
    `/api/v1/brand/category?lang=${currentLocale}`,
    fetcher,
  );

  const observerRef = useRef();

  const allData = lifeStyleApiList?.flatMap((page) => page?.data || []);
  const totalElements = lifeStyleApiList?.[0]?.pageable?.totalElements || 0;

  const lastElementRef = useCallback(
    (node) => {
      if (isValidating) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && allData?.length < totalElements) {
          setSize((prev) => prev + 1);
        }
      });
      if (node) observerRef.current.observe(node);
    },
    [isValidating, allData?.length, totalElements, setSize],
  );

  const lifeStyleData = {
    mainImg: {
      src: "/images/lifestyle/kv.png",
      alt: "lifestyle",
      title: "LIFESTYLE",
      subtitle: dict("lifeStyle.subtitle"),
    },

    listTitle: "Walk, shop, eat and drink in One Grove",
    listSubTitle: dict("lifeStyle.lifeStyleList.listSubTitle"),
    bottomList: {
      listTitle: <>{dict(`bottomList.listData.listTitle`)}</>,
      listSubTitle: <>{dict(`bottomList.listData.listSubTitle`)}</>,
      list: [
        {
          id: 2,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list2.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.2.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.2.desc`)}</>,
          url: "/whatson/14",
        },
        {
          id: 5,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list5.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.5.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.5.desc`)}</>,
          url: "/whatson/17",
        },
      ],
    },
    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: "lifestyle",
      title: dict("lifeStyle.lineBanner.title"),
      desc: dict("lifeStyle.lineBanner.desc"),
      url: "/about",
    },
  };

  useEffect(() => {
    if (pathname) {
      const desiredPath = pathname.match(/\/[^/]+$/);
      setBasePath(desiredPath ? desiredPath[0] : pathname);
    }
  }, [pathname]);

  // 카테고리 데이터
  useEffect(() => {
    if (lifeStyleCategoriesList?.data) {
      const test = lifeStyleCategoriesList?.data.map((item) => ({
        code: item?.code,
        value: item?.value,
        active: false,
      }));

      setCategoryList([{ code: "", value: "All", active: true }, ...test]);
    }
  }, [lifeStyleCategoriesList]);

  const tabClickHandler = (item, index) => {
    setCategoryList((prevList) =>
      prevList.map((it, i) => {
        return {
          ...it,
          active: i === index,
        };
      }),
    );
    router.push(
      `?lang=${currentLocale}&currentPageNo=${1}&category=${item?.code}&order=${sort}&name=${keyword}`,
      { scroll: false },
    );
  };

  const sortClickHandler = (val) => {
    setSortButton(val);
    router.push(
      `?lang=${currentLocale}&currentPageNo=${1}&category=${category}&order=${val}&name=${keyword}`,
      { scroll: false },
    );
  };
  //검색어
  const handleSearch = useMemo(
    () =>
      debounce((val) => {
        router.push(
          `?lang=${currentLocale}&currentPageNo=${1}&category=${category}&order=${sort}&name=${val}`,
          { scroll: false },
        );
      }, 1000),
    [router, sort, category],
  );

  //검색 keyup
  const onSearchKeyUp = useCallback(
    (e) => {
      setKeyword(e.currentTarget.value);
      handleSearch(e.currentTarget.value);
    },
    [handleSearch],
  );

  useEffect(() => {
    if (keyword) {
      handleSearch(keyword); // 검색 실행
    }
  }, [handleSearch, keyword]);

  useEffect(() => {
    const cateVal = searchParams.get("category") || "";
    const sortVal = searchParams.get("order") || "";
    const keywordVal = searchParams.get("name") || "";
    setSort(sortVal);
    setCategory(cateVal);
    setKeyword(keywordVal);
  }, [searchParams]);

  return (
    <div className="mx-auto">
      <KeyVisual data={lifeStyleData} />
      <div className="content-wrap">
        <div className="w-full pt-[60px] xl:pt-[150px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
          <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
            {lifeStyleData.listTitle}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
            {lifeStyleData.listSubTitle}
          </p>

          <div className="flex overflow-x-auto items-center justify-start sm:justify-center gap-2.5 px-[20px] xl:px-0 mt-[24px] xl:gap-[16px] xl:mt-[20px] scrollbar-none">
            {/*카테고리 리스트*/}
            {categoryList?.map((item, index) => (
              <button
                className={`w-fit flex items-center justify-center ${
                  item?.active
                    ? "bg-themeBlack font-bold text-white border-none"
                    : ""
                } h-[30px] p-[6px_12px] border rounded border-themeBlack box-border text-f12 text-themeBlack xl:h-[37px] xl:p-[8px_16px] xl:text-f14`}
                key={index}
                onClick={(e) => {
                  console.log(item, index, e);
                  tabClickHandler(item, index);
                }}
              >
                <span
                  className={`whitespace-nowrap ${
                    item?.active ? "font-bold text-white" : "font-medium"
                  }`}
                >
                  {item.value}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center flex-wrap px-5 lg:px-0 gap-y-5 lg:justify-between mt-10 mx-auto">
            {/*소팅*/}
            <div className="flex items-center box-border gap-4 lg:gap-5 flex-1 xm:w-full xm:flex-auto lg:flex-[0_0_auto] lg:w-fit">
              <button
                type="button"
                className={`text-f12 lg:text-f14 font-normal`}
                value={""}
                onClick={(e) => sortClickHandler(e.currentTarget.value)}
              >
                {/*최근 등록순 */}
                <span
                  className={`text-themeBlack ${sort === "" ? "opacity-100 font-bold" : "opacity-50"}`}
                >
                  {dict("common.order")}
                </span>
              </button>
              <button
                type="button"
                className={`relative text-f12 lg:text-f14 font-normal  before:content-[''] before:block before:absolute before:-left-[8px] lg:before:-left-[11px] before:top-[50%] before:-translate-y-1/2 before:w-[1px] before:h-[10px] before:bg-themeGrey `}
                value={"createDt"}
                onClick={(e) => sortClickHandler(e.currentTarget.value)}
              >
                {/*가나다*/}
                <span
                  className={`text-themeBlack ${sort === "createDt" ? "opacity-100 font-bold" : "opacity-50"}`}
                >
                  {dict("common.sort")}
                </span>
              </button>
            </div>
            {/*검색/지도*/}
            <div className="flex items-center box-border lg:gap-5 flex-1 lg:flex-[0_0_auto] h-[30px]">
              <Input
                rootClassName={"custom-input"}
                placeholder={dict("lifeStyle.placeholder")}
                onPressEnter={() => console.log("onPressEnter")}
                value={keyword}
                onChange={onSearchKeyUp}
                allowClear
                variant="underlined"
                suffix={
                  <span>
                    <Image
                      onClick={() => {
                        console.log("search");
                      }}
                      src={searchBlack}
                      alt="search_black"
                      priority
                      className="max-w-[20px] cursor-pointer w-[20px] h-[20px] "
                      width={20}
                      height={20}
                    />
                  </span>
                }
              />

              <button
                className="lg:w-[24px] lg:h-[24px]"
                type={"button"}
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <Image
                  src={map}
                  width={24}
                  height={24}
                  alt={"map"}
                  className="w-full h-full"
                />
              </button>
            </div>
          </div>

          <div className="mt-[20px] mx-[20px] xl:mx-auto">
            {isLoading && !allData?.length ? (
              <p className="text-center">로딩 중...</p>
            ) : !allData?.length ? (
              <Nodata
                description={dict("lifeStyle.nodata")}
                lang={currentLocale}
              />
            ) : (
              <>
                <ListCol4 data={allData} path={basePath} />
                <div ref={lastElementRef} className="h-[1px]" />
                {isValidating && (
                  <p className="text-center mt-4">불러오는 중...</p>
                )}
              </>
            )}
          </div>
        </div>

        <BottomList
          data={lifeStyleData.bottomList}
          title={lifeStyleData.bottomList.listTitle}
          subtitle={lifeStyleData.bottomList.listSubTitle}
        />
        <div className="mt-[80px] xl:mt-[150px]">
          <LineBanner data={lifeStyleData.lineBanner} />
        </div>
      </div>
    </div>
  );
}
