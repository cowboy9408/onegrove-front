import React from "react";
import Image from "next/image";
import icoNodata from "@images/icon/icon_nodata.svg";

export default function Nodata({ description, lang, border }) {
  if (description === "") {
    description =
      lang === "ko"
        ? "아직 원그로브에 올라온 소식이 없습니다."
        : "Please stay tuned for upcoming updates on OneGrove.";
  }

  return (
    <div
      className={`px-5 mx-auto ${border ? " lg:mt-[56px]" : "lg:mt-[60px] mt-[40px]"}`}
    >
      <div
        className={`w-full max-w-[1200px] mx-auto ${border ? "border-t border-b border-themeWhite" : ""}  lg:py-[60px] flex flex-col justify-between items-center`}
      >
        <Image src={icoNodata} alt={"icon"} width={60} height={60} />
        <p className="text-f14 mt-[20px] text-themeGray66 text-center">
          {description}
        </p>
      </div>
    </div>
  );
}
