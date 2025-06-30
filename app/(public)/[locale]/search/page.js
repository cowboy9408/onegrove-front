"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import Image from "next/image";
import { debounce } from "next/dist/server/utils";
import { useRouter } from "next/navigation";
import { Input } from "antd";
import Nodata from "@/app/components/common/NoData/nodata";
import searchBlack from "@images/icon/ic-search.svg";
import "./style.scss";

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
      }));

      const matchedCategories = newCate.filter((cateItem) =>
        allContent?.some(
          (allContentItem) => allContentItem.categoryCode === cateItem.code,
        ),
      );

      // 검색된 item 카테고리가 있는 경우
      if (matchedCategories.length > 0) {
        const updateCate = [
          { code: "", value: "All", active: !category },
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
      console.log(e.currentTarget.value, "검색어");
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
    <div className="content-wrap">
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

      {filteredContent === null ? (
        <Nodata description={dict("search.nodata")} lang={currentLocale} />
      ) : (
        // 콘텐츠 있을 때
        <div className="contents-wrap">
          <div
            className="flex overflow-x-auto items-center justify-start sm:justify-center gap-2.5 px-[20px] xl:px-0 mt-[24px] xl:gap-[16px] xl:mt-[20px] scrollbar-none"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {/*카테고리 리스트*/}
            {allCategories?.map((item, index) => (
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

          <div className="w-full mx-auto">
            {filteredContent?.map((cont, i) => (
              <div
                data-id={cont.id}
                key={cont.id}
                className="border border-themeBlack"
              >
                <p>{cont.categoryCode}</p>
                <p>{cont.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
