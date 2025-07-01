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
  const [allCategories, setAllCategories] = useState([]);
  const [allContent, setAllContent] = useState([]);
  const [filteredContent, setFilteredContent] = useState([]);

  //allContent
  const {
    data: searchContent,
    isLoading,
    error,
  } = useSWR(
    keyword ? `/api/v1/search?lang=${currentLocale}&keyword=${keyword}` : null,
    fetcherOnly,
  );
  //category
  const { data: searchAllCategories } = useSWR(
    `/api/v1/search/cateCode?lang=${currentLocale}`,
    fetcherOnly,
  );

  //초기값
  useEffect(() => {
    if (
      !searchContent ||
      !searchContent?.data ||
      searchContent.data.length <= 0
    ) {
      setAllContent(null);
      setFilteredContent(null);
      setCategory(null);
      setAllCategories(null);
    }
    //  모든 데이터
    let newContent = searchContent?.data;
    setAllContent(newContent);
    setFilteredContent(newContent);
  }, [allContent, category, searchContent, searchAllCategories]);

  useEffect(() => {
    console.log(filteredContent);
  }, [filteredContent]);

  useEffect(() => {
    if (searchAllCategories && Array.isArray(searchAllCategories)) {
      const newCate = searchAllCategories?.map((item) => ({
        code: item?.code,
        value: item?.value,
        active: false,
        count: 0,
      }));

      const categoryCounts =
        allContent?.reduce((acc, contentItem) => {
          const code = contentItem?.categoryCode || "";
          acc[code] = (acc[code] || 0) + 1;
          return acc;
        }, {}) || {};

      const matchedCategories = newCate
        .map((cateItem) => ({
          ...cateItem,
          count: categoryCounts[cateItem.code] || 0,
        }))
        .filter((cateItem) => cateItem.count > 0);

      // 검색된 item 카테고리가 있는 경우
      if (matchedCategories.length > 0) {
        const updateCate = [
          {
            code: "",
            value: "All",
            active: !category,
            count: allContent.length,
          },
          ...matchedCategories,
        ];

        if (category && category !== "") {
          updateCate.forEach((item) => {
            item.active = item.code === category;
          });
        }

        setAllCategories(updateCate);
      }
    }
  }, [allContent, category, searchAllCategories]);

  useEffect(() => {
    if (category) {
      let filted = allContent?.filter((cont) => cont.categoryCode === category);
      setFilteredContent(filted);
    } else {
      setFilteredContent(allContent);
    }
  }, [category, allContent]);

  useEffect(() => {}, []);
  const handleSearch = useCallback(
    debounce((val) => {
      router.push(`?lang=${currentLocale}&keyword=${val}`, {
        scroll: false,
      });
    }, 500), // 500ms 딜레이 적용
    [currentLocale, router],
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
    setCategory(item?.code);
  };

  if (error) {
    console.error(error, 12);
    return <Nodata description={dict("search.nodata")} lang={currentLocale} />;
  }
  return (
    <div className="content-wrap scroll-smooth">
      <div>
        <Input
          rootClassName="search-input"
          placeholder={dict("search.placeholder")}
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
      </div>
      {filteredContent === null || filteredContent?.length === 0 ? (
        <Nodata description={dict("search.nodata")} lang={currentLocale} />
      ) : (
        // 콘텐츠 있을 때
        <div className="contents-wrap mt-6 lg:mt-[60px]">
          {filteredContent && (
            <div className="w-full px-4 py-6 bg-[#E6E2E14D] box-border flex justify-center items-center lg:gap-10 gap-4 ">
              {/*카테고리 리스트*/}
              {allCategories?.map((item, index) => (
                <a
                  className={`w-fit flex items-center justify-center text-f16 ${
                    item?.active
                      ? "text-themeBlack font-bold"
                      : "text-themeGrey"
                  }`}
                  key={index}
                  onClick={(e) => {
                    //console.log(item, index, e);
                    tabClickHandler(item, index);
                  }}
                  href="#test"
                >
                  <span
                    className={`whitespace-nowrap ${item?.active ? "font-bold" : ""} `}
                  >
                    {item.value} ({item.count})
                  </span>
                </a>
              ))}
            </div>
          )}
          <div className="w-full mx-auto">
            {filteredContent?.map((cont, i) => (
              <div key={i}>
                <Link href={"/"}>{cont.title}</Link>
              </div>
            ))}

            <div id="test">
              <p className="pb-2 lg:pb-3 text-f22 lg:text-f26 text-bold text-themeBlack font-bold border-b border-theme-black">
                title
                <span className="lg:ml-2 ml-[6px] text-themeGrey lg:text-f22 text-f18 font-medium">
                  (00)
                </span>
              </p>
              {category === "lifestyle" && <ListCol4 />}
              {category === "event" && <ListCol3 />}
              {category === "pressMedia" && <BoardList />}
              {category === "stories" && <ListCol3 />}

              <button
                className="
              flex items-center justify-center gap-1 w-[150px] lg:w-[200px] mt-10 lg:mt-12 mx-auto py-2
              text-f12 lg:text-f14 rounded border border-themeBlack box-border
              "
                onClick={() => {
                  console.log("click 할때 카데고리 값 물고 api 찌르기");
                }}
              >
                {dict("search.moreBtn")}
                <Image
                  src={icoArrow}
                  alt={"icon"}
                  width={20}
                  height={20}
                  className="lg:block hidden"
                />
                <Image
                  src={icoArrowMo}
                  alt={"icon"}
                  width={18}
                  height={18}
                  className="lg:hidden block"
                />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
