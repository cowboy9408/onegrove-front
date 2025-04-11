//추후 변경 예정
import React from "react";
import Image from "next/image";
import "./style.scss";

export default function GridList({ data }) {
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
              {!item?.breakTime ? (
                <>
                  <span>{item.day.toUpperCase()}</span>
                  <span>{`${item.start} ~ ${item.end}`}</span>
                </>
              ) : (
                <div className="mt-[6px] xl:mt-[13px] w-full">
                  <p className="text-[12px] xl:text-[16px] text-themeLGrey text-center">
                    브레이크타임 {item.breakTime}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
