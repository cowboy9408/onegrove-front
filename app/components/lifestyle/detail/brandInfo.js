//추후 변경 예정
import React from "react";
import Image from "next/image";
import Link from "next/link";
import insta from "@images/icon/ic-40-sns-instagram.svg";
import facebook from "@images/icon/ic-40-sns-facebook.svg";
import youtube from "@images/icon/ic-40-sns-youtube.svg";
import snsx from "@images/icon/ic-40-sns-x.svg";

export default function BrandInfo({ data }) {
  return (
    <div className=" mt-[60px] px-5 box-border text-center lg:mt-[160px]">
      <a href={"tel:02-1234-5678"}>
        <span className="text-body text-themeGray66 ">{data?.call}</span>
      </a>
      <address className="mt-2 text-body text-themeGray66 not-italic lg:mt-3  ">
        {data?.address}
      </address>
      <Link href={data?.web} target="_blank" className="block mt-4 lg:mt-8">
        <span className="text-body text-themeGray66 ">{data?.web}</span>
      </Link>
      <div className="flex mt-4 justify-center items-center gap-5 lg:mt-5 lg:gap-5 ">
        {data?.sns?.map((item, index) => (
          <Link
            key={index}
            href={item?.href || "https://www.uniqlo.com/kr/ko/"}
            target="_blank"
          >
            <Image src={item?.name || insta} alt={item?.name} />
          </Link>
        ))}
      </div>
    </div>
  );
}
