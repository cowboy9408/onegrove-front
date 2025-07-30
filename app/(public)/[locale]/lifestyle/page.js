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
import ListCol4 from "@/app/components/common/ListCol4/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import LifestyleMap from "@/app/components/lifestyle-map";
import { useTranslations, useLocale } from "next-intl";
import Nodata from "@/app/components/common/NoData/nodata";
import useSWR from "swr";
import { Input, Modal } from "antd";
import { debounce } from "next/dist/server/utils";
import Image from "next/image";
import map from "@images/icon/map.svg";
import searchBlack from "@images/icon/ic-search.svg";
import "./style.scss";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || {});

export default function LifeStylePage(callback, deps) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [basePath, setBasePath] = useState(null);
  const router = useRouter();
  const [categoryList, setCategoryList] = useState([]); //category list
  const [sort, setSort] = useState(""); // 가나다 "" / 최신등록순 createDt
  const [category, setCategory] = useState(""); // 카테고리 탭
  const [keyword, setKeyword] = useState(""); // 카테고리 탭
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submainData, setSubmainData] = useState([]);
  const messageShownRef = useRef(false); // 메시지 표시 여부 추적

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
    fetcherOnly,
  );

  //카테고리 데이터
  const { data: lifeStyleCategoriesList = [] } = useSWR(
    `/api/v1/brand/category?lang=${currentLocale}`,
    fetcher,
  );

  // lifestyle submain
  const { data: lifestyleSubmain = {} } = useSWR(
    currentLocale ? `/api/v1/lifestyle/sub?lang=${currentLocale}` : null,
    fetcher,
  );

  //공통 하단 이벤트 리스트
  const { data: eventRandomList = [] } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher,
  );

  // 공통 하단 배너
  const { data: banner = {} } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0103?lang=${currentLocale}` : null,
    fetcherOnly,
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    },
  );

  const observerRef = useRef();
  const allData = lifeStyleApiList?.flatMap((page) => page?.data || []) || [];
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

  useEffect(() => {
    if (Array.isArray(lifestyleSubmain)) {
      setSubmainData(
        lifestyleSubmain.map((visual) => ({
          keyVisualTitle: visual.title,
          keyVisualSubTitle: visual.subTitle,
          keyVisualPc: visual.imgPc,
          keyVisualMo: visual.imgMo,
        })),
      );
    } else {
      setSubmainData([]);
    }
  }, [lifestyleSubmain]);

  //pathname
  useEffect(() => {
    if (pathname) {
      const desiredPath = pathname.match(/\/[^/]+$/);
      setBasePath(desiredPath ? desiredPath[0] : pathname);
    }
  }, [pathname]);

  // 카테고리 데이터
  useEffect(() => {
    if (lifeStyleCategoriesList) {
      const newCate = lifeStyleCategoriesList.map((item) => ({
        code: item?.code,
        value: item?.value,
        active: false,
      }));

      const updateCate = [
        { code: "", value: "All", active: !category },
        ...newCate,
      ];
      if (category) {
        const foundIndex = newCate.findIndex((item) => item.code === category);
        if (foundIndex !== -1) {
          updateCate[foundIndex + 1].active = true; // "All" 다음 인덱스부터 시작
        }
      }

      setCategoryList(updateCate);

      setTimeout(() => {
        const targetScrollY = window.innerHeight;
        window.scrollTo({
          top: targetScrollY,
          behavior: "smooth",
        });
      }, 500); // 데이터 로딩 후 스크롤 실행
    }
  }, [lifeStyleCategoriesList, category]);

  const tabClickHandler = (item, index) => {
    setCategoryList((prevList) =>
      prevList.map((it, i) => {
        return {
          ...it,
          active: i === index,
        };
      }),
    );

    router.replace(
      `?lang=${currentLocale}&currentPageNo=${1}&category=${item?.code}&order=${sort}&name=${keyword}`,
      { scroll: false },
    );
  };
  const sortClickHandler = (val) => {
    router.replace(
      `?lang=${currentLocale}&currentPageNo=${1}&category=${category}&order=${val}&name=${keyword}`,
      { scroll: false },
    );
  };
  //검색어
  const handleSearch = useCallback(
    debounce((val) => {
      console.log("category", category, "sort", sort, val);
      if (val !== "") {
        router.replace(
          `?lang=${currentLocale}&currentPageNo=${1}&category=${category}&order=${sort}&name=${val}`,
          { scroll: false },
        );
      } else {
        router.replace(
          `?lang=${currentLocale}&currentPageNo=${1}&category=&order=&name=`,
          { scroll: false },
        );
      }
    }, 1),
    [currentLocale, router, category, sort],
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

  //modal
  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    const cateVal = searchParams.get("category") || "";
    const sortVal = searchParams.get("order") || "";
    const keywordVal = searchParams.get("name") || "";
    const messageVal = searchParams.get("message") || "";

    setSort(sortVal);
    setCategory(cateVal);
    setKeyword(keywordVal);
  }, [searchParams]);

  useEffect(() => {
    const messageVal = searchParams.get("message") || "";

    // 메시지가 있으면 알림 표시 후 URL에서 제거 (한 번만)
    if (messageVal === "contentNotAvailable" && !messageShownRef.current) {
      messageShownRef.current = true;
      alert(dict("lifeStyle.contentNotAvailable"));
      // URL에서 message 파라미터 제거
      const newSearchParams = new URLSearchParams(searchParams);
      newSearchParams.delete("message");
      router.replace(`${pathname}?${newSearchParams.toString()}`, {
        scroll: false,
      });
    }
  }, [searchParams, dict, router, pathname]);

  // pathname이 변경되면 메시지 표시 상태 리셋
  useEffect(() => {
    messageShownRef.current = false;
  }, [pathname]);
  return (
    <div className="mx-auto">
      <KeyVisual data={submainData} />
      <div className="wrap">
        <div className="w-full pt-[60px] xl:pt-[150px] mx-auto xl:max-w-[1260px] xl:px-[30px] xl:mx-auto xl:mp-20 box-border overflow-hidden">
          <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack px-[20px] tracking-chap64">
            {dict("lifeStyle.lifeStyleList.listTitle")}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
            {dict("lifeStyle.lifeStyleList.listSubTitle")}
          </p>

          <div
            className="flex overflow-x-auto items-center justify-start sm:justify-center gap-2.5 px-[20px] xl:px-0 mt-[24px] xl:gap-[16px] xl:mt-[20px] scrollbar-none"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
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
                  //console.log(item, index, e);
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

          <div className="flex items-center flex-wrap px-5 xl:px-0 gap-y-5 justify-between mt-10 mx-auto">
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
                //onPressEnter={() => console.log("onPressEnter")}
                value={keyword}
                onChange={onSearchKeyUp}
                allowClear
                variant="underlined"
                suffix={
                  <span>
                    <Image
                      // onClick={() => {
                      //   console.log("search");
                      // }}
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

              {/* {searchParams.get("map") === "true" && ( */}
              <button
                className={`lg:w-[24px] lg:h-[24px]`}
                type={"button"}
                onClick={(e) => {
                  e.preventDefault();
                  showModal();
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
              {/* )} */}

              <Modal
                closable={{ "aria-label": "Custom Close Button" }}
                open={isModalOpen}
                onOk={handleOk}
                onCancel={handleCancel}
                centered
                width={{
                  xs: "90%",
                  sm: "90%",
                  md: "90%",
                  lg: "90%",
                  xl: "90%",
                  xxl: "90%",
                }}
                footer=""
              >
                <LifestyleMap
                  key={isModalOpen ? "modal-open" : "modal-closed"}
                />
              </Modal>
            </div>
          </div>

          <div className="mt-[20px] mx-[20px] xl:mx-auto lg:min-h-[400px] transition-[minHeight] duration-150 ease-in-out overflow-y-hidden">
            {isLoading || !allData?.length ? (
              <Nodata
                description={dict("lifeStyle.nodata")}
                lang={currentLocale}
              />
            ) : (
              <div className="lg:min-h-[400px] transition-[minHeight] duration-150 ease-in-out overflow-y-hidden">
                <ListCol4 data={allData} path={basePath} />
                <div ref={lastElementRef} className="h-[1px]" />
                {/* {isValidating && (
                  <p className="text-center mt-4">불러오는 중...</p>
                )} */}
              </div>
            )}
          </div>
        </div>

        <BottomList
          maxLength={2}
          data={Array.isArray(eventRandomList) ? eventRandomList : []}
          title={dict(`bottomList.listData.listTitle`)}
          subtitle={dict(`bottomList.listData.listSubTitle`)}
        />
        <div className="mt-[80px] xl:mt-[150px]">
          <LineBanner data={banner} />
        </div>
      </div>
    </div>
  );
}
