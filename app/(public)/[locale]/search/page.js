"use client";
import React, { useState, useEffect, useCallback } from "react";
import { useTranslations, useLocale } from "next-intl";
import _axios from "@/app/lib/axios";
import useSWR from "swr";
import Image from "next/image";
import { debounce } from "next/dist/server/utils";
import { useRouter, useSearchParams } from "next/navigation";
import { Input } from "antd";
import ListCol4 from "@/app/components/common/ListCol4/page";
import BoardList from "@/app/components/whatson/pm/BoardList";
import ListCol3 from "@/app/components/common/ListCol3/page";
import StoriesListCol3 from "@/app/components/common/StoriesListCol3/page";
import Nodata from "@/app/components/common/NoData/nodata";
import "./style.scss";
import icoArrow from "@images/icon/ic20_down.svg";
import icoArrowMo from "@images/icon/chevron_forward.svg";
import searchBlack from "@images/icon/ic-search.svg";
import LineBanner from "@/app/components/common/LineBanner/page";

//const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);
const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || null);

export default function Search() {
  const router = useRouter();
  const dict = useTranslations();
  const currentLocale = useLocale();
  const searchParams = useSearchParams();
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
  //base ~ 맨 처음 데이터
  const [baseBrand, setBaseBrand] = useState({ list: [], totalCount: 0 });
  const [baseEvent, setBaseEvent] = useState({ list: [], totalCount: 0 });
  const [baseStories, setBaseStories] = useState({ list: [], totalCount: 0 });
  const [basePress, setBasePress] = useState({ list: [], totalCount: 0 });
  // 리스트
  const [viewList, setViewList] = useState(false);
  // 더보기 버튼
  const [viewButton, setViewButton] = useState({
    brand: false,
    event: false,
    press: false,
    stories: false,
  });
  // 더보기 눌렀을 때 가져올 데이터
  const [searchKeys, setSearchKeys] = useState({
    brand: null,
    event: null,
    press: null,
    stories: null,
  });
  //더보기 이후 currentPage
  const [indices, setIndices] = useState({
    brand: 2,
    event: 2,
    press: 2,
    stories: 2,
  });

  //allContent
  const {
    data: allSearchContent,
    isLoading,
    error,
  } = useSWR(
    keyword
      ? `/api/v1/search?lang=${currentLocale}&keyword=${encodeURIComponent(keyword)}&currentPageNo=1`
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
    currentLocale ? `/api/v1/banner/detail/bn0101?lang=${currentLocale}` : null,
    fetcherOnly,
  );

  // 더보기 버튼 눌렀을 때 추가 데이터
  const { data: addBrandData = {} } = useSWR(searchKeys.brand, fetcherOnly);
  const { data: addEventData = {} } = useSWR(searchKeys.event, fetcherOnly);
  const { data: addPressData = {} } = useSWR(searchKeys.press, fetcherOnly);
  const { data: addStoriesData = {} } = useSWR(searchKeys.stories, fetcherOnly);
  //todo 추후 삭제
  // useEffect(() => {
  //   console.log("api 출력", addBrandData);
  // }, [addBrandData]);

  //초기 키워드 값 (헤더에서 검색시 넘어오는 키워드)
  useEffect(() => {
    const keywordVal = searchParams.get("keyword");
    let decodedKeyword = "";

    if (keywordVal) {
      try {
        decodedKeyword = decodeURIComponent(keywordVal); // 디코딩
      } catch (error) {
        decodedKeyword = keywordVal; // 에러시 원본 사용
      }
    }

    setKeyword(decodedKeyword);
  }, [searchParams]);

  //초기 컨텐츠 값
  useEffect(() => {
    if (allSearchContent?.pageable?.totalElements > 0) {
      // brand 섹션 처리
      if (allSearchContent?.data?.brand?.totalCount > 0) {
        setBaseBrand({
          list: allSearchContent.data?.brand?.list || [],
          totalCount: allSearchContent.data?.brand?.totalCount || 0,
        });
        setViewButton((prev) => ({
          ...prev,
          brand: allSearchContent.data?.brand?.totalCount > 4,
        }));
      }
      // event 섹션 처리
      if (allSearchContent.data?.event?.totalCount > 0) {
        setBaseEvent({
          list: allSearchContent.data?.event?.list || [],
          totalCount: allSearchContent.data?.event?.totalCount || 0,
        });
        setViewButton((prev) => ({
          ...prev,
          event: allSearchContent.data?.event?.totalCount > 3,
        }));
      }
      // press 섹션 처리
      if (allSearchContent.data?.press?.totalCount > 0) {
        setBasePress({
          list: allSearchContent.data?.press?.list || [],
          totalCount: allSearchContent.data?.press?.totalCount || 0,
        });
        setViewButton((prev) => ({
          ...prev,
          press: allSearchContent.data?.press?.totalCount > 3,
        }));
      }
      // stories 섹션 처리
      if (allSearchContent.data?.stories?.totalCount > 0) {
        setBaseStories({
          list: allSearchContent.data?.stories?.list || [],
          totalCount: allSearchContent.data?.stories?.totalCount || 0,
        });
        setViewButton((prev) => ({
          ...prev,
          stories: allSearchContent.data?.stories?.totalCount > 3,
        }));
      }
      //view List
      setViewList(true);
    } else {
      setViewList(false);
      setBaseBrand({ list: [], totalCount: 0 });
      setBaseEvent({ list: [], totalCount: 0 });
      setBasePress({ list: [], totalCount: 0 });
      setBaseStories({ list: [], totalCount: 0 });
    }
    setAllCategories((prev) => {
      return [{ ...prev, active: prev.findIndex((ca) => ca.id === "brand") }];
    });
    setSearchKeys({ brand: null, event: null, press: null, stories: null });
  }, [allSearchContent, keyword]);

  //category setting
  useEffect(() => {
    console.log(allSearchContent, "allSearchContent");
    if (allSearchContent?.pageable?.totalElements > 0) {
      setAllCategories((prevList) => {
        const activeIndex = prevList.findIndex((ca) => ca.active);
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

  //addData brand
  useEffect(() => {
    if (addBrandData?.data) {
      setBaseBrand((prev) => {
        const newList = [...prev.list, ...addBrandData.data];
        setViewButton((prevButton) => ({
          ...prevButton,
          brand: indices.brand <= Math.ceil(prev.totalCount / 4),
        }));
        return {
          ...prev,
          list: newList,
          pageable: {
            ...prev.pageable,
            currentPageNo: addBrandData.pageable?.currentPageNo,
          },
        };
      });
      setSearchKeys((prev) => ({ ...prev, brand: null }));
    }
  }, [addBrandData, indices.brand]);
  //addData event
  useEffect(() => {
    if (addEventData?.data) {
      setBaseEvent((prev) => {
        const newList = [...prev.list, ...addEventData.data];
        setViewButton((prevButton) => ({
          ...prevButton,
          event: indices.event <= Math.ceil(prev.totalCount / 3),
        }));
        return {
          ...prev,
          list: newList,
          pageable: {
            ...prev.pageable,
            currentPageNo: addBrandData.pageable?.currentPageNo,
          },
        };
      });
      setSearchKeys((prev) => ({ ...prev, event: null }));
    }
  }, [addEventData, indices.event]);
  //addData press
  useEffect(() => {
    if (addPressData?.data) {
      setBasePress((prev) => {
        const newList = [...prev.list, ...addPressData.data];

        setViewButton((prevButton) => ({
          ...prevButton,
          press: indices.press <= Math.ceil(prev.totalCount / 3),
        }));
        return {
          ...prev,
          list: newList,
          pageable: {
            ...prev.pageable,
            currentPageNo: addBrandData.pageable?.currentPageNo,
          },
        };
      });
      setSearchKeys((prev) => ({ ...prev, press: null }));
    }
  }, [addPressData, indices.press]);
  //addData stroies
  useEffect(() => {
    if (addStoriesData?.data) {
      setBaseStories((prev) => {
        const newList = [...prev.list, ...addStoriesData.data];
        setViewButton((prevButton) => ({
          ...prevButton,
          stories: indices.stories <= Math.ceil(prev.totalCount / 3),
        }));
        return {
          ...prev,
          list: newList,
          pageable: {
            ...prev.pageable,
            currentPageNo: addBrandData.pageable?.currentPageNo,
          },
        };
      });
      setSearchKeys((prev) => ({ ...prev, stories: null }));
    }
  }, [addStoriesData, indices.stories]);

  //search
  const handleSearch = useCallback(
    debounce((val) => {
      const encodedKeyword = encodeURIComponent(val);

      router.push(
        `?lang=${currentLocale}&keyword=${encodedKeyword}&currentPageNo=1`,
        {
          scroll: false,
        },
      );
    }, 1000), // 1000ms 딜레이 적용
    [currentLocale, router],
  );
  //키업이벤트
  const onSearchKeyUp = useCallback(
    (e) => {
      setKeyword(e.currentTarget.value);
      handleSearch(e.currentTarget.value);
    },
    [handleSearch],
  );

  // 메뉴 active
  const tabClickHandler = (item, index) => {
    const section = document.getElementById(item?.id);
    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "center", // 요소를 뷰포트의 중앙에 위치
      });
    }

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

  //더보기 클릭 핸들러
  const moreBtnClickHandler = (category) => {
    // console.log(category, keyword, "필수값 체크 카테고리 키워드 ");
    if (keyword) {
      const newIndex = indices[category];
      const newKey = `/api/v1/search/${category}?lang=${currentLocale}&keyword=${encodeURIComponent(keyword)}&currentPageNo=${newIndex}`;
      setSearchKeys((prev) => ({ ...prev, [category]: newKey }));
      setIndices((prev) => ({ ...prev, [category]: prev[category] + 1 }));
    }
  };

  if (error) {
    console.error(error, "error");
    return (
      <div className="min-h-[calc(100vh-294px)] pt-[120px] lg:pt-[250px] box-border">
        <Nodata description={dict("search.nodata")} lang={currentLocale} />
      </div>
    );
  }
  return (
    <div className="scroll-smooth">
      <div className="search-wrap content-wrap">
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
            <div className="w-full px-4 py-6 bg-[#E6E2E14D] box-border flex justify-center items-center flex-wrap lg:gap-10 gap-4 ">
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
            </div>
            <div>
              {/* //카테고리영역 */}
              {baseBrand.totalCount > 0 && (
                <div className="search-con" id="brand">
                  <h3 className="text-f26 text-themeBlack font-semibold flex items-center">
                    Lifestyle
                    <span className="ml-2 text-f22 text-themeGrey font-medium">
                      ({baseBrand.totalCount})
                    </span>
                  </h3>
                  <div className="lg:mt-10 mt-5 lg:pt-10 pt-5 border-t border-themeLGrey">
                    <ListCol4 data={baseBrand?.list} path={"lifestyle"} />
                  </div>

                  {viewButton.brand && (
                    <button
                      className="
              flex items-center justify-center gap-1 w-[150px] lg:w-[200px] mt-10 lg:mt-12 mx-auto py-2
              text-f12 lg:text-f14 rounded border border-themeBlack box-border
              "
                      onClick={() => {
                        moreBtnClickHandler("brand");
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
                  )}
                </div>
              )}
              {baseEvent?.totalCount > 0 && (
                <div className="search-con" id="event">
                  <h3 className="text-f26 text-themeBlack font-semibold flex items-center">
                    Event & Promotion
                    <span className="ml-2 text-f22 text-themeGrey font-medium">
                      ({baseEvent.totalCount})
                    </span>
                  </h3>
                  <div className="lg:mt-10 mt-5  lg:pt-10 pt-5 border-t border-themeLGrey">
                    <ListCol3 data={baseEvent?.list} path={"whatson"} />
                  </div>

                  {viewButton.event && (
                    <button
                      className="
              flex items-center justify-center gap-1 w-[150px] lg:w-[200px] mt-10 lg:mt-12 mx-auto py-2
              text-f12 lg:text-f14 rounded border border-themeBlack box-border
              "
                      onClick={() => {
                        moreBtnClickHandler("event");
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
                  )}
                </div>
              )}
              {basePress.totalCount > 0 && (
                <div className="search-con" id="press">
                  <h3 className="text-f26 text-themeBlack font-semibold flex items-center">
                    Press & Media
                    <span className="ml-2 text-f22 text-themeGrey font-medium">
                      ({basePress?.totalCount})
                    </span>
                  </h3>
                  <div className="lg:mt-10 mt-5">
                    <BoardList
                      data={basePress?.list}
                      path={"whatson/pressmedia"}
                    />
                  </div>

                  {viewButton.press && (
                    <button
                      className="
              flex items-center justify-center gap-1 w-[150px] lg:w-[200px] mt-10 lg:mt-12 mx-auto py-2
              text-f12 lg:text-f14 rounded border border-themeBlack box-border
              "
                      onClick={() => {
                        moreBtnClickHandler("press");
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
                  )}
                </div>
              )}
              {baseStories.totalCount > 0 && (
                <div className="search-con" id="stories">
                  <h3 className="text-f26 text-themeBlack font-semibold flex items-center">
                    Stories of One Grove
                    <span className="ml-2 text-f22 text-themeGrey font-medium">
                      ({baseStories.totalCount})
                    </span>
                  </h3>
                  <div className="lg:mt-10 mt-5 lg:pt-10 pt-5 border-t border-themeLGrey">
                    <StoriesListCol3
                      data={baseStories?.list}
                      path={"whatson/stories"}
                    />
                  </div>

                  {viewButton.stories && (
                    <button
                      className="
              flex items-center justify-center gap-1 w-[150px] lg:w-[200px] mt-10 lg:mt-12 mx-auto py-2
              text-f12 lg:text-f14 rounded border border-themeBlack box-border
              "
                      onClick={() => {
                        moreBtnClickHandler("stories");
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
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <Nodata description={dict("search.nodata")} lang={currentLocale} />
        )}
      </div>

      <div className="mt-[60px] xl:mt-[120px]">
        <LineBanner data={banner} />
      </div>
    </div>
  );
}
