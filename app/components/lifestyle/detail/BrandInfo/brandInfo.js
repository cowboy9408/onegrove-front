//추후 변경 예정
import React from "react";
import Image from "next/image";
import insta from "@images/icon/ic-40-sns-instagram.svg";
import facebook from "@images/icon/ic-40-sns-facebook.svg";
import youtube from "@images/icon/ic-40-sns-youtube.svg";
import x from "@images/icon/ic-40-sns-x.svg";
import blog from "@images/icon/ic-40-sns-blog.svg";

const snsIcon = {
  instagram: insta,
  facebook: facebook,
  youtube: youtube,
  x: x,
  blog: blog,
};

export default function BrandInfo({ data }) {
  //console.log(data);
  return (
    <div className="mt-[40px] px-5 box-border text-center xl:mt-[100px]">
      {data?.call && (
        <a
          href={`tel:${data?.call}`}
          className="block w-fit mt-3 xl:mt-5 mx-auto"
          title={data?.call}
        >
          <span className="text-f14 xl:text-f16 text-themeGray66 ">
            {data?.call}
          </span>
        </a>
      )}
      {data?.address && (
        <address className="mt-1 text-f14 xl:text-f16 text-themeGray66 not-italic xl:mt-2  ">
          {data?.address}
        </address>
      )}

      {data?.web && (
        <a
          href={data?.web}
          target="_blank"
          className="block w-fit mt-3 xl:mt-5 mx-auto"
        >
          <span className="text-f14 xl:text-f16 text-themeGray66 ">
            {data?.web}
          </span>
        </a>
      )}
      {data?.sns && (
        <div className="flex mt-[8px] xl:mt-4 justify-center items-center gap-5 xl:mt-5 xl:gap-5 ">
          {data?.sns?.map((item, index) =>
            item.link !== "null" ? (
              <a key={index} href={item?.link} target="_blank">
                <Image
                  src={snsIcon[item?.name]}
                  alt={item?.name}
                  width={40}
                  height={40}
                  className="w-[24px] xl:w-[40px]"
                />
              </a>
            ) : (
              ""
            ),
          )}
        </div>
      )}
    </div>
  );
}
