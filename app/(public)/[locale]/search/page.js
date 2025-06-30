"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import FullImage from "@/app/components/work/FullImage/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import Tab from "@/app/components/common/Tab/Tab";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import searchBlack from "@images/icon/ic-search.svg";
import Nodata from "@/app/components/common/NoData/nodata";
import { debounce } from "next/dist/server/utils";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Input } from "antd";
import "./style.scss";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function Search({ params }) {
  const router = useRouter();
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [keyword, setKeyword] = useState("");
  const [categoryList, setCategoryList] = useState([]);
  const [category, setCategory] = useState("");
  const [content, setContent] = useState(null);

  //content
  const {
    data: searchContent,
    isLoading,
    error,
  } = useSWR(
    keyword ? `/api/v1/search?lang=${currentLocale}&keyword=${keyword}` : null,
    fetcherOnly,
  );
  //category
  const { data: searchCategoryList } = useSWR(
    `/api/v1/search/cateCode?lang=${currentLocale}`,
    fetcherOnly,
  );
  // 검색시 카테고리 전체 리스트
  useEffect(() => {
    if (searchCategoryList) {
      const newCate = searchCategoryList.map((item) => ({
        code: item?.code,
        value: item?.value,
        active: false,
      }));

      const updateCate = [
        { code: "", value: "All", active: !category },
        ...newCate,
      ];
      console.log(updateCate, "update cate" + "");
      if (category) {
        const foundIndex = newCate.findIndex((item) => item.code === category);
        if (foundIndex !== -1) {
          updateCate[foundIndex + 1].active = true; // "All" 다음 인덱스부터 시작
        }
      }

      setCategoryList(updateCate);
    }
  }, [searchCategoryList, category]);

  useEffect(() => {
    if (!searchContent) {
      setContent(null);
    } else {
      setContent(searchContent?.data);
      console.log(searchContent);
    }
  }, [searchContent]);

  const handleSearch = useCallback(
    debounce((val) => {
      router.push(`?lang=${currentLocale}&keyword=${val}`, {
        scroll: false,
      });
    }, 1000), // 500ms 딜레이 적용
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

      {content === null ? (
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
                  //tabClickHandler(item, index);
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

          <div className="w-full mx-auto ">
            {content.map((cont, i) => (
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
