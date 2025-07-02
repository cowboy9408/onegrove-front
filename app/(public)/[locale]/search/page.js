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
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function Search() {
  const router = useRouter();
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [allCategories, setAllCategories] = useState(null);
  const [filteredContent, setFilteredContent] = useState([]);
  const [baseBrand, setBaseBrand] = useState({});
  const [baseEvent, setBaseEvent] = useState({});
  const [baseStories, setBaseStories] = useState({});
  const [basePress, setBasePress] = useState({});
  const [viewList, setViewList] = useState(false);
  const [viewButton, setVIewButton] = useState({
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
    fetcher,
  );
  //category
  const { data: searchAllCategories } = useSWR(
    `/api/v1/search/cateCode?lang=${currentLocale}`,
    fetcherOnly,
  );

  //초기값
  useEffect(() => {
    if (allSearchContent) {
      // brand 섹션 처리
      if (allSearchContent.brand?.totalCount > 0) {
        setBaseBrand(allSearchContent.brand);
        setVIewButton((prev) => ({
          ...prev,
          brand: allSearchContent.brand?.totalCount > 3,
        }));
      }
      // event 섹션 처리
      if (allSearchContent.event?.totalCount > 0) {
        setBaseEvent(allSearchContent.event);
        setVIewButton((prev) => ({
          ...prev,
          event: allSearchContent.event?.totalCount > 3,
        }));
      }
      // press 섹션 처리
      if (allSearchContent.press?.totalCount > 0) {
        setBasePress(allSearchContent.press);
        setVIewButton((prev) => ({
          ...prev,
          press: allSearchContent.press?.totalCount > 3,
        }));
      }
      // stories 섹션 처리
      if (allSearchContent.stories?.totalCount > 0) {
        setBaseStories(allSearchContent.stories);
        setVIewButton((prev) => ({
          ...prev,
          stories: allSearchContent.stories?.totalCount > 3,
        }));
      }
    }
    //console.log("allSearchContent", allSearchContent);
  }, [allSearchContent]);

  //검색 결과
  useEffect(() => {
    setViewList(
      baseEvent?.totalCount > 0 ||
        basePress?.totalCount > 0 ||
        baseStories?.totalCount > 0 ||
        baseBrand?.totalCount > 0,
    );
  }, [baseEvent, basePress, baseStories, baseBrand]);

  useEffect(() => {
    console.log("viewList", viewList);
  }, [viewList]);

  useEffect(() => {
    if (allSearchContent && searchAllCategories) {
      setAllCategories([
        {
          id: "brand",
          name: dict("search.all"),
          active: true,
        },
        {
          id: "brand",
          name: "Lifestyle",
          length: allSearchContent?.brand?.totalCount,
          active: false,
        },
        {
          id: "event",
          name: "Event & Promotion",
          length: allSearchContent?.event?.totalCount,
          active: false,
        },
        {
          id: "press",
          name: "Press & Media",
          length: allSearchContent?.press?.totalCount,
          active: false,
        },
        {
          id: "stories",
          name: "Stories of One Grove",
          length: allSearchContent?.stories?.totalCount,
        },
      ]);
    }
  }, [allSearchContent, searchAllCategories, category, dict]);

  const handleSearch = useCallback(
    debounce((val) => {
      router.push(`?lang=${currentLocale}&keyword=${val}`, {
        scroll: false,
      });
    }, 500), // 500ms 딜레이 적용
    [currentLocale, router, allSearchContent],
  );

  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0102?lang=${currentLocale}` : null,
    fetcherOnly,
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
      {!viewList ? (
        <Nodata description={dict("search.nodata")} lang={currentLocale} />
      ) : (
        <div className="contents-wrap mt-6 lg:mt-[60px]">
          <div className="w-full px-4 py-6 bg-[#E6E2E14D] box-border flex justify-center items-center lg:gap-10 gap-4 ">
            {/* 카테고리 영역 */}
            {allCategories?.map((item, index) => (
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
                {index === 0 && (
                  <span
                    className={`whitespace-nowrap ${item?.active ? "font-bold" : ""} text-themeBlack font-bold `}
                  >
                    {item.name}
                  </span>
                )}
                {index > 0 && item.length > 0 && (
                  <span
                    className={`whitespace-nowrap ${item?.active ? "font-bold" : ""} `}
                  >
                    {item.name} ({item.length})
                  </span>
                )}
              </a>
            ))}
            {/* //카테고리영역 */}
          </div>
        </div>
      )}
    </div>
  );
}
