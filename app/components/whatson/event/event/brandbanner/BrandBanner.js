import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";
import React from "react";

export default function BrandBanner({ data, lang }) {
  console.log(data, " brand banner");
  return (
    <div className="relative flex items-start justify-end mt-[60px] flex-col w-full h-[400px] px-5 pb-[40px] box-border xl:flex-row xl:justify-between xl:items-end xl:h-[380px] xl:mt-[120px] xl:px-[40px] xl:pb-[60px] ">
      <div className="z-10 flex flex-col xl:flex-[0_0_1200px]  xl:max-w-[calc(100%-236px)] ">
        <p className="text-f32 font-bold text-white xl:text-f44">
          {data?.title}
        </p>
        <p className="mt-2 text-white whitespace-pre-line text-f14 xl:text-f16 leading-[1.5] ">
          {data?.desc}
        </p>
      </div>
      <Link
        href={data?.url}
        className="mt-5 button-basic bg-themeLGrey z-10 xl:mt-0"
      >
        <p className="txt leading-[18px] !font-semibold">
          {lang === "en" ? "View Brand Details" : "브랜드 자세히 보기"}
        </p>
        {/*  todo en / ko 변경만하면됨*/}
      </Link>
      <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Image
          src={data?.img}
          alt={"img"}
          width={1920}
          height={380}
          className="w-full h-full object-cover hidden xl:block"
        />
        <Image
          src={data?.moImg}
          alt={"img"}
          width={360}
          height={400}
          className="w-full h-full object-cover block xl:hidden"
        />
      </div>
    </div>
  );
}
