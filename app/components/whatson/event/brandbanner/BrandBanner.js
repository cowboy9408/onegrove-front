import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";
import React from "react";

export default function BrandBanner({ data, lang }) {
  return (
    <div className="relative flex items-start justify-end mt-[60px] flex-col w-full h-[400px] px-5 pb-[40px] box-border lg:flex-row lg:justify-between lg:items-end lg:h-[380px] lg:mt-[120px] lg:px-[40px] lg:pb-[60px] ">
      <div className="z-10 flex flex-col lg:flex-[0_0_1200px]  lg:max-w-[calc(100%-236px)] ">
        <p className="text-f32 font-bold text-white lg:text-f44">
          {data?.title}
        </p>
        <p className="mt-2 text-white whitespace-pre-line text-f14 lg:text-f16 leading-[1.5] ">
          {data?.desc}
        </p>
      </div>
      <Link
        href={`/lifestyle/${data?.url}`}
        className="mt-5 button-basic bg-themeLGrey z-10 lg:mt-0"
      >
        <p className="txt leading-[18px] !font-semibold">
          {lang === "en" ? "View Brand Details" : "브랜드 자세히 보기"}
        </p>
      </Link>
      <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 min-h-[300px] max-h-[400px]">
        <Image
          src={data?.img}
          alt={"img"}
          width={1920}
          height={380}
          className="w-full h-full object-cover hidden lg:block aspect-[1920/360]"
          sizes={"(max-width: 1)"}
        />
        <Image
          src={data?.moImg}
          alt={"img"}
          width={360}
          height={400}
          className="w-full h-full object-cover block lg:hidden aspect-[360/400]"
        />
      </div>
    </div>
  );
}
