//추후 변경 예정
import React from "react";
import Image from "next/image";
import imgSm from "@images/lifestyle/detail/img2.png";
import imgLg from "@images/lifestyle/detail/img6.png";

export default function GridList({ data }) {
  console.log(data, "grid");
  return (
    <div className="grid grid-cols-2 gap-5 w-full mt-10 mx-auto px-5 box-border xl:mt-[100px] xl:max-w-[1320px] xl:grid-cols-4  xl:gap-6">
      {data?.smImg?.map((item, i) => (
        <Image
          src={item?.src}
          alt={item.alt || "small image"}
          width={302}
          height={302}
          key={i}
          className="w-full h-full"
        />
      ))}
      <Image
        src={data?.lgImg?.src}
        alt={data?.lgImg?.alt || "large image"}
        width={954}
        height={459}
        className="col-span-2 w-full xl:col-span-3"
      />
      <div className="time-table">
        <ul>
          {data?.timeTable?.map((item, index) => (
            <li key={index}>
              <span>{item.day.toUpperCase()}</span>
              <span>{`${item.start} ~ ${item.end}`}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
