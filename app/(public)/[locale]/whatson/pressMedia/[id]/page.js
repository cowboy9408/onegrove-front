"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import _axios from "@/app/lib/axios";
import useSWR from "swr";

import Editor from "@/app/components/lifestyle/detail/editor/editor";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { useLocale, useTranslations } from "next-intl";
import BrandBanner from "@/app/components/whatson/event/brandbanner/BrandBanner";
import linkIcon from "@images/whatson/pressMedia/link.svg";

const fetcher = (url) => _axios.get(url).then(res => res.data.data);

export default function PressMediaDetail() {
  const { id } = useParams();
  // const [currentData, setCurrentData] = useState(null);
  const [bList, setBList] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const currentLocale = useLocale();
  const dict = useTranslations();

  const bannerData = {
    title: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.title`),
    desc: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.desc`),
    url: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.url`),
    img: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.img`),
    moImg: dict(`whatsOnSubMain.details.event.1.brandBanner.banner.moImg`),
  };
  const bottomList = [
    {
      //디라이프스타일
      id: 2,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/banner/thelifestyle.png",
      alt: "lifestyle",
      title: <>{dict(`bottomList.listData.list.2.title`)}</>,
      desc: <>{dict(`bottomList.listData.list.2.desc`)}</>,
      url: "/whatson/2",
    },

    {
      //교보
      id: 4,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/banner/kyobobook.png",
      alt: "lifestyle",
      title: <>{dict(`bottomList.listData.list.4.title`)}</>,
      desc: <>{dict(`bottomList.listData.list.4.desc`)}</>,
      url: "/whatson/4",
    },
    {
      //팀홀튼 > 라운지 엑스로 변경
      id: 5,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/whatson/list5.png",
      alt: "lifestyle",
      title: <>{dict(`bottomList.listData.list.5.title`)}</>,
      desc: <>{dict(`bottomList.listData.list.5.desc`)}</>,
      url: "/whatson/5",
    },
    {
      //뱅션
      id: 11,
      flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
      src: "/images/whatson/list11.png",
      alt: "lifestyle",
      title: <>{dict(`whatsOnSubMain.details.event.11.title`)}</>,
      desc: <>{dict(`whatsOnSubMain.details.event.11.editor.title`)}</>,
      url: "/whatson/11",
    },
  ];
  const data = {
    1: {
      label: <>{dict(`whatsOnSubMain.details.inside.1.name`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.1.title`)}</>,
      date: "2025. 04. 21",
      link: [
        { name: "link", url: "/whatson/details/1" },
        { name: "link", url: "/whatson/details/1" },
      ],
      img: {
        src: "/images/whatson/detail/kyobo/kyobo3.png",
        caption: <>testcaption</>,
        width: "1080",
        height: "540",
      },
      editor: (
        <>
          <h3>
            <>{dict(`whatsOnSubMain.details.inside.1.editor01.h3`)}</>
          </h3>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p1`)}</p>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p2`)}</p>
          <br />
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor01.p3`)}
          </p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p4`)}</p>
        </>
      ),
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.1.banner`)}</>,
          url: "/about",
          button: "Plan Your Visit ",
        },
      },
    },
    2: {
      label: <>{dict(`whatsOnSubMain.details.inside.1.name`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.1.title`)}</>,
      date: "2025. 04. 21",
      link: [
        { name: "link", url: "/whatson/details/1" },
        { name: "link", url: "/whatson/details/1" },
      ],
      img: {
        src: "/images/whatson/detail/kyobo/kyobo3.png",
        caption: <>{dict(`whatsOnSubMain.details.inside.1.img3Caption`)}</>,
        width: "1080",
        height: "540",
      },
      editor: (
        <>
          <h3>
            <>{dict(`whatsOnSubMain.details.inside.1.editor01.h3`)}</>
          </h3>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p1`)}</p>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p2`)}</p>
          <br />
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor01.p3`)}
          </p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p4`)}</p>
        </>
      ),
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.1.banner`)}</>,
          url: "/about",
          button: "Plan Your Visit ",
        },
      },
    },
    3: {
      label: <>{dict(`whatsOnSubMain.details.inside.1.name`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.1.title`)}</>,
      date: "2025. 04. 21",
      link: [
        { name: "link", url: "/whatson/details/1" },
        { name: "link", url: "/whatson/details/1" },
      ],
      img: {
        src: "/images/whatson/detail/kyobo/kyobo3.png",
        caption: <>{dict(`whatsOnSubMain.details.inside.1.img3Caption`)}</>,
        width: "1080",
        height: "540",
      },
      editor: (
        <>
          <h3>
            <>{dict(`whatsOnSubMain.details.inside.1.editor01.h3`)}</>
          </h3>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p1`)}</p>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p2`)}</p>
          <br />
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor01.p3`)}
          </p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p4`)}</p>
        </>
      ),
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.1.banner`)}</>,
          url: "/about",
          button: "Plan Your Visit ",
        },
      },
    },
    4: {
      label: <>{dict(`whatsOnSubMain.details.inside.1.name`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.1.title`)}</>,
      date: "2025. 04. 21",
      link: [
        { name: "link", url: "/whatson/details/1" },
        { name: "link", url: "/whatson/details/1" },
      ],
      img: {
        src: "/images/whatson/detail/kyobo/kyobo3.png",
        caption: <>{dict(`whatsOnSubMain.details.inside.1.img3Caption`)}</>,
        width: "1080",
        height: "540",
      },
      editor: (
        <>
          <h3>
            <>{dict(`whatsOnSubMain.details.inside.1.editor01.h3`)}</>
          </h3>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p1`)}</p>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p2`)}</p>
          <br />
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor01.p3`)}
          </p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p4`)}</p>
        </>
      ),
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.1.banner`)}</>,
          url: "/about",
          button: "Plan Your Visit ",
        },
      },
    },
    5: {
      label: <>{dict(`whatsOnSubMain.details.inside.1.name`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.1.title`)}</>,
      date: "2025. 04. 21",
      link: [
        { name: "link", url: "/whatson/details/1" },
        { name: "link", url: "/whatson/details/1" },
      ],
      img: {
        src: "/images/whatson/detail/kyobo/kyobo3.png",
        caption: <>{dict(`whatsOnSubMain.details.inside.1.img3Caption`)}</>,
        width: "1080",
        height: "540",
      },
      editor: (
        <>
          <h3>
            <>{dict(`whatsOnSubMain.details.inside.1.editor01.h3`)}</>
          </h3>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p1`)}</p>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p2`)}</p>
          <br />
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor01.p3`)}
          </p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p4`)}</p>
        </>
      ),
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.1.banner`)}</>,
          url: "/about",
          button: "Plan Your Visit ",
        },
      },
    },
  };


  const { data: currentData, error, isLoading } = useSWR(
    id ? `/api/v1/press/${id}?lang=${currentLocale}` : null,
    fetcher
  );
  useEffect(() => {
    if (id) {




      // setCurrentData(data[id]);
      setBList(
        bottomList.filter((item) => item.id !== Number(id)).slice(-3, 4),
      );
    } else {
      setCurrentData(null);
      setBList([]);
    }
  }, [id]);


  useEffect(() => {
    if (currentData) {
      console.log("상세 불러오기:", currentData);
    }
  }, [currentData]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1280px)");
    setIsMobile(mediaQuery.matches);
    const handleResize = () => {
      setIsMobile(mediaQuery.matches);
    };
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  if (isLoading) return <div className="mt-[100px] text-center">Loading...</div>;
  if (error) return <div className="mt-[100px] text-center text-red-500">데이터를 불러오지 못했습니다.</div>;
  if (!currentData) return <></>;

  return (
    <div className="min-h-[100vh] overflow-hidden mt-[84px] lg:mt-[250px]">
      <div className="lg:pb-[80px] px-5 box-border">
        <div className="h-full relative lg:w-full lg:max-w-[900px] lg:mx-auto">
          <div className=" w-full box-border">
            <h3 className="text-themeGray66 text-f16 font-semibold lg:text-f20">
              {currentData?.category}
            </h3>
            <h1 className="mt-3 text-f28 font-bold text-black break-words break-keep lg:mt-1 lg:text-f44">
              {currentData?.title}
            </h1>
            <p className="mt-2 text-f14 text-themeGray66 font-normal lg:mt-2 lg:text-f16 opacity-80">
              {currentData?.publishDate}
            </p>
          </div>
        </div>
        {/* <div className="flex flex-wrap justify-center items-center w-full mx-auto xl:max-w-[900px] xl:mt-10 gap-2 ">
          {currentData.link?.map((item) => (
            <a href={item?.href} key={item?.name}>
              <Image src={linkIcon} alt="linkIcon" width={40} height={40} />
            </a>
          ))}
        </div> */}
        {/* 공통 : image1 */}
        {/* <div className="w-fit max-w-[1120px] mt-[60px] mx-auto lg:px-5 box-border lg:mt-[80px]">
          <Image
            src={currentData?.img?.src}
            alt={"img"}
            width={currentData?.img?.width}
            height={currentData?.img?.height}
            className="w-fill h-auto block"
          />
          
          {currentData?.img?.caption && (
            <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-5 leading-[150%] opacity-80">
              {currentData?.img?.caption}
            </p>
          )}
        </div> */}

        {/* 공통 : 텍스트 영역 */}
        <div className="w-full mx-auto mt-[100px] box-border lg:max-w-[940px] lg:px-5 lg:mt-[80px]">
          <div className="w-fit mx-auto lg:max-w-[900px]">
            <Editor data={currentData?.content} />
          </div>
        </div>
      </div>
      {/*하단 리스트 영역*/}
      <BottomList
        data={bList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      <div className="mt-[90px] lg:mt-[70px] mx-auto lg:max-w-[1280px] lg:px-5 box-border"></div>
      {/*브랜드 배너 영역 > lifestyle 브랜드 상세 이동*/}
      <BrandBanner lang={currentLocale} data={bannerData} />{" "}
    </div>
  );
}
