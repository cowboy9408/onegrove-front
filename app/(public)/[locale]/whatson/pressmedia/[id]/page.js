"use client";

import { notFound, useParams, useRouter } from "next/navigation";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import _axios from "@/app/lib/axios";
import useSWR from "swr";

import Editor from "@/app/components/common/editor/editor";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { useLocale, useTranslations } from "next-intl";
import BrandBanner from "@/app/components/whatson/event/brandbanner/BrandBanner";
import LineBanner from "@/app/components/common/LineBanner/page";
import linkIcon from "@images/whatson/pressMedia/link.svg";

const fetcher = (url) => _axios.get(url).then((res) => res.data.data);

export default function PressMediaDetail() {
  const { id } = useParams();
  const [bList, setBList] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const currentLocale = useLocale();
  const dict = useTranslations();
  const router = useRouter();

  //todo 추후 베너 데이터
  // const bannerData = {
  //   title: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.title`),
  //   desc: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.desc`),
  //   url: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.url`),
  //   img: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.img`),
  //   moImg: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.moImg`),
  // };

  const lineBanner = {
    src: "/images/main/linebanner.png",
    alt: "lifestyle",
    title: dict("lifeStyle.lineBanner.title"),
    desc: dict("lifeStyle.lineBanner.desc"),
    url: "/about",
  };
  //todo 공통 하단 리스트
  const bottomList = [
    {
      //디라이프스타일
      id: 2,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/banner/thelifestyle.png",
      alt: "lifestyle",
      title: <>{dict(`bottomList.listData.list.2.title`)}</>,
      desc: <>{dict(`bottomList.listData.list.2.desc`)}</>,
      url: "/whatson/14",
    },

    {
      //교보
      id: 4,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/banner/kyobobook.png",
      alt: "lifestyle",
      title: <>{dict(`bottomList.listData.list.4.title`)}</>,
      desc: <>{dict(`bottomList.listData.list.4.desc`)}</>,
      url: "/whatson/16",
    },
    {
      //팀홀튼 > 라운지 엑스로 변경
      id: 5,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/whatson/list5.png",
      alt: "lifestyle",
      title: <>{dict(`bottomList.listData.list.5.title`)}</>,
      desc: <>{dict(`bottomList.listData.list.5.desc`)}</>,
      url: "/whatson/17",
    },
    // {
    //   //뱅션
    //   id: 11,
    //   flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
    //   src: "/images/whatson/list11.png",
    //   alt: "lifestyle",
    //   title: <>{dict(`whatsOnSubMain.details.event.11.title`)}</>,
    //   desc: <>{dict(`whatsOnSubMain.details.event.11.editor.title`)}</>,
    //   url: "/whatson/11",
    // },
  ];

  //상세 api
  const {
    data: currentData,
    error,
    isLoading,
  } = useSWR(id ? `/api/v1/press/${id}?lang=${currentLocale}` : null, fetcher);

  //하단 이벤트 리스트
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=2`,
    fetcher,
  );

  useEffect(() => {
    if (id) {
      setBList(
        bottomList.filter((item) => item.id !== Number(id)).slice(-3, 4),
      );
    } else {
      setBList([]);
    }
  }, [id]);

  //en과 ko의 데이터가 다른 경우
  useEffect(() => {
    if (currentData) {
      console.log("상세 불러오기:", currentData);
    }
    if (currentData === null) {
      alert(
        currentLocale === "en"
          ? "The page you are looking for does not exist."
          : "페이지가 존재하지 않습니다.",
      );
      router.push("/whatson/pressmedia");
    }
  }, [currentData]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1024px)");
    setIsMobile(mediaQuery.matches);
    const handleResize = () => {
      setIsMobile(mediaQuery.matches);
    };
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  const copyLink = async () => {
    try {
      const url = window.location.href;
      await navigator.clipboard.writeText(url);
      alert(
        currentLocale === "ko"
          ? "현재 페이지의 URL이 클립보드에 복사되었습니다."
          : "The URL of the current page has been copied to the clipboard.",
      );
    } catch (err) {
      console.error("복사 실패:", err);
    }
  };

  if (isLoading)
    return <div className="mt-[100px] text-center">Loading...</div>;
  if (error) return notFound();
  if (!currentData) return <></>;

  return (
    <div className="min-h-[100vh] overflow-hidden mt-[84px] lg:mt-[250px]">
      <div className="px-5 box-border">
        <div className="h-full relative lg:w-full lg:max-w-[900px] lg:mx-auto">
          <div className=" w-full box-border">
            <h3 className="text-themeGray66 text-f16 font-semibold lg:text-f20 text-center">
              {currentData?.category}
            </h3>
            <h1 className="mt-3 text-f28 font-bold text-black break-words break-keep lg:mt-1 lg:text-f44 text-center">
              {currentData?.title}
            </h1>
            <p className="mt-2 text-f14 text-themeGray66 font-normal lg:mt-2 lg:text-f16 opacity-80 text-center">
              {currentData?.publishDate}
            </p>
            <button onClick={copyLink} className="block mx-auto mt-5 lg:mt-10">
              <Image
                src={linkIcon}
                alt={"link copy button"}
                width={40}
                height={40}
                className={"w-6 h-6 lg:w-10 lg:h-10"}
              />
            </button>
          </div>
        </div>

        {/* 공통 : 텍스트 영역 */}
        <div className="w-full mx-auto mt-[100px] box-border lg:max-w-[940px] lg:px-5 lg:mt-[80px]">
          <div className="w-full mx-auto lg:max-w-[900px]">
            <Editor data={currentData?.content} />
          </div>
        </div>
      </div>
      {/*하단 리스트 영역*/}
      <BottomList
        data={eventRandomList || []}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      <div className="mt-[90px] lg:mt-[70px] mx-auto max-w-[1280px] lg:px-5 box-border"></div>
      {/*브랜드 배너 영역 > lifestyle 브랜드 상세 이동*/}
      {/* <BrandBanner lang={currentLocale} data={bannerData} />{" "} */}

      <div className="mt-[80px] xl:mt-[150px]">
        <LineBanner data={lineBanner} />
      </div>
    </div>
  );
}
