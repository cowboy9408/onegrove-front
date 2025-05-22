"use client";

import { Link } from "@/i18n/routing";
import { useParams, usePathname } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { useLocale, useTranslations } from "next-intl";
import BrandBanner from "@/app/components/whatson/event/brandbanner/BrandBanner";
import { notFound } from "next/navigation";
import Editor from "@/app/components/lifestyle/detail/editor/editor";

export default function Detail() {
  const dict = useTranslations("");
  const { id } = useParams();
  const pathname = usePathname(); // usePathname 직접 사용
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [bList, setBList] = useState([]);
  const [isValid, setIsValid] = useState(true);
  const [editorData, setEditorData] = useState({});
  const currentLocale = useLocale();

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

  const bannerData = {
    title: dict(`whatsOnSubMain.details.event.${id}.brandBanner.banner.title`),
    desc: dict(`whatsOnSubMain.details.event.${id}.brandBanner.banner.desc`),
    url: dict(`whatsOnSubMain.details.event.${id}.brandBanner.banner.url`),
    img: dict(`whatsOnSubMain.details.event.${id}.brandBanner.banner.img`),
    moImg: dict(`whatsOnSubMain.details.event.${id}.brandBanner.banner.moImg`),
  };

  useEffect(() => {
    const exists = dict.raw(`whatsOnSubMain.details.event.${id}`);

    if (!exists) {
      setIsValid(false);
    }
    console.log(exists.editor);

    const test = {
      title: exists?.editor?.title,
      p1: exists?.editor?.p1,
      p1_link_title: exists?.editor?.p1_link_title,
      p1_link: exists?.editor?.p1_link,
      lineThrough: exists?.editor?.lineThrough,
      lineThrough1: exists?.editor?.lineThrough1,
      p2: exists?.editor?.p2,
      p3: exists?.editor?.p3,
      s1: exists?.editor?.s1,
      sp1: exists?.editor?.sp1,
      s2: exists?.editor?.s2,
      sp2: exists?.editor?.sp2,
      s3: exists?.editor?.s3,
      sp3: exists?.editor?.sp3,
      sp3_1: exists?.editor?.sp3_1,
      sp3_1_link: exists?.editor?.sp3_1_link,
      sp3_2: exists?.editor?.sp3_2,
      sp3_2_link: exists?.editor?.sp3_2_link,
    };

    setEditorData(test);

    setBList(bottomList.filter((item) => item.id !== Number(id)).slice(-3, 4));
    // if (bottomList.length < 3) {
    //   setBList(bottomList.filter((item) => item.id !== Number(id)));
    // } else {
    //   setBList(
    //     bottomList
    //       .filter((item) => item.id !== Number(id))
    //       .filter((item) => {
    //         const n = Number(id);
    //         let targetId = [n === 1 ? n + 3 : n - 1, n + 1, n + 2];
    //         console.log(targetId);
    //         return targetId.includes(item.id) && item.id > 0;
    //       })
    //       //.sort((a, b) => b.id - a.id)
    //       .slice(0, 3),
    //   );
    // }
  }, [id]);

  useEffect(() => {
    if (pathname) {
      const desiredPath = pathname.match(/\/[^/]+$/);
      if (desiredPath) {
        setBasePath(desiredPath[0]);
      } else {
        setBasePath(pathname);
      }
      setIsReady(true);
    }
  }, [pathname]);

  if (!isValid) {
    // fallback을 사용하여 notFound를 렌더링
    notFound(); // Next.js가 404 페이지로 redirect
    return null;
  }

  return (
    <div className="mt-[144px] xl:mt-[240px] ">
      <div className="whatson-detail detail-wrap box-border">
        <div className="h-full relative xl:w-full xl:max-h-[540px]">
          <div className=" w-full box-border text-center">
            <h1 className=" px-5 text-f28 font-bold text-center text-black break-words break-keep xl:text-f44">
              {dict(`whatsOnSubMain.details.event.${id}.title`)}
            </h1>
            <p className="mt-[6px] text-f14 text-themeGray66 font-normal xl:mt-2.5 xl:text-f16 opacity-80">
              {dict(`whatsOnSubMain.details.event.${id}.date`)}
            </p>
          </div>
        </div>
        <div className="w-full mt-[40px] mx-auto px-5 box-border xl:mt-[100px] xl:w-[1280px] xl:px-[100px]">
          <Image
            src={dict(`whatsOnSubMain.details.event.${id}.img`)}
            alt={"img"}
            width={1080}
            height={715}
            className="w-full"
          />
        </div>

        <div className="w-full mx-auto px-5 xl:max-w-[1280px] box-border xl:mt-[100px] mt-[60px]">
          <div className="w-full xl:max-w-[980px] xl:px-10 mx-auto">
            <div className="editor whitespace-pre-line">
              <h3 className="font-700 text-f32">{editorData?.title}</h3>
              <p>
                {editorData?.p1}
                {editorData?.p1_link_title && (
                  <a href={editorData?.p1_link} target={"_blank"}>
                    <span className="underline">
                      {editorData?.p1_link_title}
                    </span>
                  </a>
                )}
                {editorData?.p2}
              </p>
              {editorData.s1 && (
                <strong className="font-bold block">{editorData?.s1}</strong>
              )}
              {/*단락 1*/}
              {editorData?.sp1 && (
                <p>
                  {editorData?.sp1}
                  {editorData.lineThrough && (
                    <>
                      <span className="line-through">
                        {editorData.lineThrough}
                      </span>
                      <span>
                        {editorData.lineThrough1 && editorData.lineThrough1}
                      </span>
                    </>
                  )}
                </p>
              )}
              {editorData.s2 && (
                <>
                  {/*단락 2*/}
                  <strong className="block font-bold">{editorData.s2}</strong>
                  <p>{editorData.sp2}</p>
                </>
              )}
              {editorData.s3 && (
                <>
                  {/*단락 3*/}
                  <strong className="block font-bold">{editorData.s3}</strong>
                  <p>
                    {editorData.sp3}
                    {editorData.sp3_1 && (
                      <>
                        <a href={editorData.sp3_1_link} target="_blank">
                          <span className="underline">{editorData.sp3_1}</span>
                        </a>
                        {editorData.sp3_2 && <span>{editorData.sp3_2}</span>}
                      </>
                    )}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {dict.has(`whatsOnSubMain.details.event.${id}.poster.src`) && (
          <div className="lg:mt-20 mt-[60px] xl:w-fit xl:h-fit mx-auto w-full px-5">
            <Image
              src={dict(`whatsOnSubMain.details.event.${id}.poster.src`)}
              alt={"img"}
              width={dict(`whatsOnSubMain.details.event.${id}.poster.w`)}
              height={dict(`whatsOnSubMain.details.event.${id}.poster.h`)}
              className="w-full h-full object-cover"
            />
          </div>
        )}
      </div>
      <BottomList
        data={bList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      <BrandBanner lang={currentLocale} data={bannerData} />
    </div>
  );
}
