//추후 변경 예정
import React from "react";
import Image from "next/image";
import "./style.scss";

export default function GridList({ data, lang }) {
  return (
    <div className="grid grid-cols-2 gap-5 w-full mt-10 mx-auto px-[20px]   xl:px-0 box-border xl:mt-[80px] xl:max-w-[900px] xl:grid-cols-4  xl:gap-[16px]">
      
      <Image
        src={data?.contentImg1?.path || "/images/blank.png"}
        alt={data?.contentImg1?.classification || "small image"}
        width={426}
        height={426}
        unoptimized
        className="w-full h-full bg-tehemeGrey object-cover"
      />
      <Image
        src={data?.contentImg2?.path || "/images/blank.png"}
        alt={data?.contentImg2?.classification || "small image"}
        width={426}
        height={426}
        unoptimized
        className="w-full h-full bg-tehemeGrey object-cover"
      />
      <Image
        src={data?.contentImg3?.path || "/images/blank.png"}
        alt={data?.contentImg3?.classification || "small image"}
        width={426}
        height={426}
        unoptimized
        className="w-full h-full bg-tehemeGrey object-cover"
      />
      <Image
        src={data?.contentImg4?.path || "/images/blank.png"}
        alt={data?.contentImg4?.classification || "small image"}
        width={426}
        height={426}
        unoptimized
        className="w-full h-full bg-tehemeGrey object-cover"
      />

      <Image
        src={data?.contentImg5?.path || "/images/blank.png"}
        alt={data?.contentImg5?.classification || "large image"}
        width={671}
        height={323}
        unoptimized
        className="col-span-2 w-full xl:col-span-3 aspect-[671/323] bg-tehemeGrey object-cover"
      />
      <div className="time-table">
        <ul>
          {['mon', 'thu', 'wed', 'tue', 'fri', 'sat', 'sun'].map((item, index) => (
            <li key={item}>
              {(data?.[item] && data?.[item] !== '') && (
                <>
                  <span>{item.toUpperCase()}</span>
                  <span>
                    {data?.[item] || ""}
                  </span>
                </>
              )}
            </li>
          ))}

          {(data?.breakTime && data?.breakTime !== '') && (
            <>
              <div className="mt-[12px] xl:mt-[12px] w-full">
                {/*font12*/}
                <p className="text-xs xl:text-xs text-themeLGrey text-center">
                  {lang === "en" ? "BreakTime" : "브레이크타임"}{" "}
                  {data?.breakTime}
                </p>
              </div>
            </>
          )}
        </ul>
      </div>
    </div>
  );
}
