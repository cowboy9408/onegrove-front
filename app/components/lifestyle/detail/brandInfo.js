//추후 변경 예정
import React from "react";
import Image from "next/image";

export default function BrandInfo({ data }) {
  console.log(data);
  return (
    <div className=" mt-[60px] px-5 box-border text-center lg:mt-[160px]">
      <a href={"tel:02-1234-5678"}>
        <span className="text-body text-themeGray66 ">{data?.call}</span>
      </a>
      <address className="mt-2 text-body text-themeGray66 not-italic lg:mt-3  ">
        {data?.address}
      </address>
      <a href={data?.web} target="_blank" className="block mt-4 lg:mt-8">
        <span className="text-body text-themeGray66 ">{data?.web}</span>
      </a>
      <div className="flex mt-4 justify-center items-center gap-5 lg:mt-5 lg:gap-5 ">
        {data?.sns?.map((item, index) => (
          <a key={index} href={item?.link} target="_blank">
            <Image src={item?.src} alt={item?.name} width={40} height={40} />
          </a>
        ))}
      </div>
    </div>
  );
}
