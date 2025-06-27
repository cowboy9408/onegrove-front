"use client";
import React, { useState, useEffect } from "react";
import { useTranslations, useLocale } from "next-intl";
import KeyVisual from "@/app/components/common/KeyVisual/KeyVisual";
import InOnegrove from "@/app/components/work/InOnegrove/page";
import FullImage from "@/app/components/work/FullImage/page";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import Tab from "@/app/components/common/Tab/Tab";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import Nodata from "@/app/components/common/NoData/nodata";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function Search({ params }) {
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [keyword, setKeyword] = useState("test");
  const [categoryList, setCategoryList] = useState([]);
  const [category, setCategory] = useState("");
  const [content, setContent] = useState(null);

  //content
  const { data: searchContent } = useSWR(
    keyword ? `/api/v1/search?lang=${currentLocale}&keyword=${keyword}` : null,
    fetcherOnly,
  );
  //category
  const { data: searchCategoryList } = useSWR(
    `/api/v1/search/cateCode?lang=${currentLocale}`,
    fetcherOnly,
  );

  useEffect(() => {
    if (searchCategoryList) {
      console.log(searchContent);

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
    console.log(categoryList, "categoryList");
  }, [categoryList]);

  useEffect(() => {
    if (!searchContent) {
      setContent(null);
    } else {
      setContent(searchContent?.data);
    }
  }, [searchContent]);

  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0102?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  return (
    <>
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
        </div>
      )}
    </>
  );
}
