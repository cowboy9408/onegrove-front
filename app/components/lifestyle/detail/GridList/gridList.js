//추후 변경 예정
import React from "react";
import Image from "next/image";
import "./style.scss";

export default function GridList({ data, lang }) {
  return (
    <div className="grid grid-cols-2 gap-5 w-full mt-10 mx-auto px-[20px]   lg:px-0 box-border lg:mt-[80px] lg:max-w-[900px] lg:grid-cols-4  lg:gap-[16px]">
      {data?.smImg?.map((item, i) => (
        <Image
          src={item?.src}
          alt={item.alt || "small image"}
          width={426}
          height={426}
          key={i}
          className="w-full h-full"
        />
      ))}
      <Image
        src={data?.lgImg?.src}
        alt={data?.lgImg?.alt || "large image"}
        width={671}
        height={323}
        className="col-span-2 w-full lg:col-span-3"
      />
      <div className="time-table">
        <ul>
          {data?.timeTable?.map((item, index) => (
            <li key={index}>
              {!item?.breakTime ? (
                <>
                  <span>{item.day.toUpperCase()}</span>
                  <span>
                    {item.closed
                      ? lang === "en"
                        ? "Closed"
                        : "휴진"
                      : `${item.start} ~ ${item.end}`}
                  </span>
                </>
              ) : (
                <>
                  <div className="mt-[12px] lg:mt-[12px] w-full">
                    {/*font12*/}
                    <p className="text-xs lg:text-xs text-themeLGrey text-center">
                      {lang === "en" ? "BreakTime" : "브레이크타임"}{" "}
                      {item.breakTime}
                    </p>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
