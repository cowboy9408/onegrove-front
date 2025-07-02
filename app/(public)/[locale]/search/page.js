"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import Image from "next/image";
import { debounce } from "next/dist/server/utils";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Input } from "antd";
import ListCol4 from "@/app/components/common/ListCol4/page";
import BoardList from "@/app/components/whatson/pm/BoardList";
import ListCol3 from "@/app/components/common/ListCol3/page";
import Nodata from "@/app/components/common/NoData/nodata";
import "./style.scss";
import icoArrow from "@images/icon/ic20_down.svg";
import icoArrowMo from "@images/icon/chevron_forward.svg";
import searchBlack from "@images/icon/ic-search.svg";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || null);

export default function Search() {
  const router = useRouter();
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [allCategories, setAllCategories] = useState([
    {
      id: "brand",
      name: dict("search.all"),
      active: true,
    },
    {
      id: "lifestyle",
      name: "Lifestyle",
      length: 0,
      active: false,
    },
    {
      id: "event",
      name: "Event & Promotion",
      length: 0,
      active: false,
    },
    {
      id: "press",
      name: "Press & Media",
      length: 0,
      active: false,
    },
    {
      id: "stories",
      name: "Stories of One Grove",
      length: 0,
      active: false,
    },
  ]);
  const [filteredContent, setFilteredContent] = useState([]);
  const [baseBrand, setBaseBrand] = useState({});
  const [baseEvent, setBaseEvent] = useState({});
  const [baseStories, setBaseStories] = useState({});
  const [basePress, setBasePress] = useState({});
  const [viewList, setViewList] = useState(false);
  const [viewButton, setViewButton] = useState({
    brand: false,
    event: false,
    press: false,
    stories: false,
  });

  //allContent
  const {
    data: allSearchContent,
    isLoading,
    error,
  } = useSWR(
    keyword
      ? `/api/v1/search?lang=${currentLocale}&keyword=${keyword}&currentPageNo=1`
      : null,
    fetcherOnly,
  );
  //category
  const { data: searchAllCategories } = useSWR(
    `/api/v1/search/cateCode?lang=${currentLocale}`,
    fetcherOnly,
  );
  //banner
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0102?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  //초기값
  useEffect(() => {
    console.log(
      allSearchContent?.pageable?.totalElements > 0,
      "all LIst 전체 리스트 값 ",
    );
    if (allSearchContent?.pageable?.totalElements > 0) {
      // brand 섹션 처리
      if (allSearchContent?.data?.brand?.totalCount > 0) {
        setBaseBrand(allSearchContent.data?.brand);
        setViewButton((prev) => ({
          ...prev,
          brand: allSearchContent.data?.brand?.totalCount > 3,
        }));
      }
      // event 섹션 처리
      if (allSearchContent.data?.event?.totalCount > 0) {
        setBaseEvent(allSearchContent.event);
        setViewButton((prev) => ({
          ...prev,
          event: allSearchContent.data?.event?.totalCount > 3,
        }));
      }
      // press 섹션 처리
      if (allSearchContent.data?.press?.totalCount > 0) {
        setBasePress(allSearchContent.data?.press);
        setViewButton((prev) => ({
          ...prev,
          press: allSearchContent.press?.totalCount > 3,
        }));
      }
      // stories 섹션 처리
      if (allSearchContent.stories?.totalCount > 0) {
        setBaseStories(allSearchContent.stories);
        setViewButton((prev) => ({
          ...prev,
          stories: allSearchContent.stories?.totalCount > 3,
        }));
      }
      //view List
      setViewList(true);
    } else {
      setViewList(false);
    }
  }, [allSearchContent]);

  useEffect(() => {
    console.log(allSearchContent, searchAllCategories);
    if (allSearchContent?.pageable?.totalElements > 0) {
      console.log("검색, 전체 카테고리가 있을 떄 ");
      setAllCategories((prevList) => {
        const activeIndex = prevList.findIndex((ca) => ca.active);
        console.log(activeIndex);
        return [
          {
            id: "brand",
            name: dict("search.all"),
            length: allSearchContent?.pageable?.totalElements,
            active: activeIndex === 0,
          },
          {
            id: "brand",
            name: "Lifestyle",
            length: allSearchContent?.data?.brand?.totalCount,
            active: activeIndex === 1,
          },
          {
            id: "event",
            name: "Event & Promotion",
            length: allSearchContent?.data?.event?.totalCount,
            active: activeIndex === 2,
          },
          {
            id: "press",
            name: "Press & Media",
            length: allSearchContent?.data?.press?.totalCount,
            active: activeIndex === 3,
          },
          {
            id: "stories",
            name: "Stories of One Grove",
            length: allSearchContent?.data?.stories?.totalCount,
            active: activeIndex === 4,
          },
        ];
      });
    }
  }, [allSearchContent, searchAllCategories, category, dict]);

  useEffect(() => {
    console.log(allCategories, "카테고리 셋팅 확인");
  }, [allCategories]);

  const handleSearch = useCallback(
    debounce((val) => {
      router.push(`?lang=${currentLocale}&keyword=${val}&currentPageNo=1`, {
        scroll: false,
      });
    }, 500), // 500ms 딜레이 적용
    [currentLocale, router, allSearchContent],
  );

  const onSearchKeyUp = useCallback(
    (e) => {
      setKeyword(e.currentTarget.value);
      handleSearch(e.currentTarget.value);
    },
    [handleSearch],
  );

  const tabClickHandler = (item, index) => {
    setAllCategories((prevList) =>
      prevList.map((ca, i) => {
        return {
          ...ca,
          active: i === index,
        };
      }),
    );
    setCategory(item?.code);
  };

  if (error) {
    console.error(error, "error");
    return <Nodata description={dict("search.nodata")} lang={currentLocale} />;
  }
  return (
    <div className="content-wrap scroll-smooth">
      <div className="w-auto mx-auto max-w-[900px]">
        <Input
          rootClassName="search-input"
          placeholder={dict("search.placeholder")}
          onPressEnter={() => console.log("onPressEnter")}
          value={keyword}
          onChange={onSearchKeyUp}
          variant="underlined"
          suffix={
            <span className="">
              <Image
                onClick={() => {
                  console.log("search");
                }}
                src={searchBlack}
                alt="search_black"
                priority
                className="max-w-6 cursor-pointer w-6 h-6 "
                width={24}
                height={24}
              />
            </span>
          }
          allowClear
        />
      </div>
      {viewList ? (
        <div className="contents-wrap mt-6 lg:mt-[60px]">
          <div className="w-full px-4 py-6 bg-[#E6E2E14D] box-border flex justify-center items-center lg:gap-10 gap-4 ">
            {/* 카테고리 영역 */}
            {allCategories?.map(
              (item, index) =>
                item?.length > 0 && (
                  <a
                    className={`w-fit flex items-center justify-center text-f16 ${
                      item?.active ? "" : "text-themeGrey"
                    }`}
                    key={index}
                    onClick={(e) => {
                      e.preventDefault();
                      console.log(e.currentTarget);
                      //return !e.currentTarget?.active;
                      //console.log(item, index, e);
                      tabClickHandler(item, index);
                    }}
                    href={`#${item?.id}`}
                  >
                    <span
                      className={`whitespace-nowrap ${item?.active ? "text-themeBlack font-bold" : ""} `}
                    >
                      {item.name}
                      {index !== 0 && (
                        <span
                          className={`text-f14 ${item?.active ? "text-themeBlack font-bold" : ""}`}
                        >
                          ({item.length})
                        </span>
                      )}
                    </span>
                  </a>
                ),
            )}
            {/* //카테고리영역 */}
          </div>
        </div>
      ) : (
        <Nodata description={dict("search.nodata")} lang={currentLocale} />
      )}
    </div>
  );
}
