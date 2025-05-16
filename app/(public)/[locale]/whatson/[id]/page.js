"use client";

import { Link } from "@/i18n/routing";
import { useParams, usePathname } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { useTranslations } from "next-intl";

export default function Detail() {
  const dict = useTranslations("");
  const { id } = useParams();
  const pathname = usePathname(); // usePathname 직접 사용
  const [basePath, setBasePath] = useState(null);
  const [isReady, setIsReady] = useState(false);
  const [bList, setBList] = useState([]);

  const bottomList = [
    // {
    //   //버거킹
    //   id: 1,
    //   flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
    //   src: "/images/banner/burgerking.png",
    //   alt: "lifestyle",
    //   title: <>{dict(`bottomList.listData.list.1.title`)}</>,
    //   desc: <>{dict(`bottomList.listData.list.1.desc`)}</>,
    //   url: "/whatson/1",
    // },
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

  useEffect(() => {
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

  return (
    <div className="mt-[144px] xl:mt-[240px] ">
      <div className="whatson-detail detail-wrap pb-[100px] lg:pb-[150px] box-border">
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

        <div className="w-full mx-auto mt-[60px] px-10 xl:max-w-[1280px] box-border xl:mt-[100px]">
          <div className="w-full xl:max-w-[980px] xl:px-10 mx-auto">
            <div className="editor whitespace-pre-line">
              <h3 className="font-700 text-f32">
                {dict(`whatsOnSubMain.details.event.${id}.editor.title`)}
              </h3>
              <p>
                {dict(`whatsOnSubMain.details.event.${id}.editor.p1`)}
                {dict.has(
                  `whatsOnSubMain.details.event.${id}.editor.p1_link_title`,
                ) && (
                  <a
                    href={dict(
                      `whatsOnSubMain.details.event.${id}.editor.p1_link`,
                    )}
                    target={"_blank"}
                  >
                    <span className="underline">
                      {dict(
                        `whatsOnSubMain.details.event.${id}.editor.p1_link_title`,
                      )}
                    </span>
                  </a>
                )}
                {dict.has(`whatsOnSubMain.details.event.${id}.editor.p2`) && (
                  <>{dict(`whatsOnSubMain.details.event.${id}.editor.p2`)}</>
                )}
              </p>
              {dict.has(`whatsOnSubMain.details.event.${id}.editor.s1`) && (
                <strong className="font-bold block">
                  {dict(`whatsOnSubMain.details.event.${id}.editor.s1`)}
                </strong>
              )}
              {/*단락 1*/}
              {dict.has(`whatsOnSubMain.details.event.${id}.editor.sp1`) && (
                <p>
                  {dict(`whatsOnSubMain.details.event.${id}.editor.sp1`)}
                  {dict.has(
                    `whatsOnSubMain.details.event.${id}.editor.lineThrough`,
                  ) && (
                    <>
                      <span className="line-through">
                        {dict(
                          `whatsOnSubMain.details.event.${id}.editor.lineThrough`,
                        )}
                      </span>
                      <span>
                        {dict.has(
                          `whatsOnSubMain.details.event.${id}.editor.lineThrough1`,
                        ) &&
                          dict(
                            `whatsOnSubMain.details.event.${id}.editor.lineThrough1`,
                          )}
                      </span>
                    </>
                  )}
                </p>
              )}
              {dict.has(`whatsOnSubMain.details.event.${id}.editor.s2`) && (
                <>
                  {/*단락 2*/}
                  <strong className="block font-bold">
                    {dict(`whatsOnSubMain.details.event.${id}.editor.s2`)}
                  </strong>
                  <p>{dict(`whatsOnSubMain.details.event.${id}.editor.sp2`)}</p>
                </>
              )}
              {dict.has(`whatsOnSubMain.details.event.${id}.editor.s3`) && (
                <>
                  {/*단락 3*/}
                  <strong className="block font-bold">
                    {dict(`whatsOnSubMain.details.event.${id}.editor.s3`)}
                  </strong>
                  <p>
                    {dict(`whatsOnSubMain.details.event.${id}.editor.sp3`)}
                    {dict.has(
                      `whatsOnSubMain.details.event.${id}.editor.sp3_1`,
                    ) ? (
                      <>
                        <a
                          href={dict(
                            `whatsOnSubMain.details.event.${id}.editor.sp3_1_link`,
                          )}
                          target="_blank"
                        >
                          <span className="underline">
                            {dict(
                              `whatsOnSubMain.details.event.${id}.editor.sp3_1`,
                            )}
                          </span>
                        </a>
                        {dict.has(
                          `whatsOnSubMain.details.event.${id}.editor.sp3_2`,
                        ) && (
                          <span>
                            {dict(
                              `whatsOnSubMain.details.event.${id}.editor.sp3_2`,
                            )}
                          </span>
                        )}
                      </>
                    ) : (
                      ""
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
      <div className="">
        <BottomList
          data={bList}
          title={dict(`bottomList.listData.listTitle`)}
          subtitle={dict(`bottomList.listData.listSubTitle`)}
        />
      </div>
      {/*{dict(`whatsOnSubMain.details.event.${id}.brandBanner.banner`) && ()}*/}
      <div className="relative flex items-start justify-end mt-[60px] flex-col w-full h-[400px] px-5 pb-[40px] box-border xl:flex-row xl:justify-between xl:items-end xl:h-[380px] xl:mt-[120px] xl:px-[40px] xl:pb-[60px] ">
        <div className="z-10 flex flex-col xl:flex-[0_0_1200px]  xl:max-w-[calc(100%-236px)] ">
          <p className="text-f32 font-bold text-white xl:text-f44">
            {dict(
              `whatsOnSubMain.details.event.${id}.brandBanner.banner.title`,
            )}
          </p>
          <p className="mt-2 text-white whitespace-pre-line text-f14 xl:text-f16 leading-[1.5] ">
            {dict(`whatsOnSubMain.details.event.${id}.brandBanner.banner.desc`)}
          </p>
        </div>
        <Link
          href={dict(
            `whatsOnSubMain.details.event.${id}.brandBanner.banner.url`,
          )}
          className="mt-5 button-basic bg-themeLGrey z-10 xl:mt-0"
        >
          <p className="txt leading-[18px] !font-semibold">
            {dict(`whatsOnSubMain.details.event.${id}.brandBanner.banner.btn`)}
          </p>
        </Link>
        <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Image
            src={dict(
              `whatsOnSubMain.details.event.${id}.brandBanner.banner.img`,
            )}
            alt={"img"}
            width={1920}
            height={380}
            className="w-full h-full object-cover hidden xl:block"
          />
          <Image
            src={dict(
              `whatsOnSubMain.details.event.${id}.brandBanner.banner.moImg`,
            )}
            alt={"img"}
            width={360}
            height={400}
            className="w-full h-full object-cover block xl:hidden"
          />
        </div>
      </div>
    </div>
  );
}
