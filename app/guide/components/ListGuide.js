"use client";

import Image from "next/image";
// import TestImg02 from "/images/whatson/testimg.png";

const guideData = {
  img: {
    src: "/images/lifestyle/lifestyle_bg.png",
    alt: "lifestyle",
    title: "Lifestyle",
    subtitle: "편안한 쇼핑과 휴식을 제공하는 복합공간",
  },
};

export default function ListGuide() {
  return (
    <>
      <div className="flex-1">
        <p className="body1"></p>
        <dl>
          <dt className="body1">Pc : 4열 / Mo : 2열</dt>
          <div>
            <div className="aspect-[407.5/494]">
              {/* <Image
                src={TestImg02}
                alt={`testimg`}
                width={552}
                height={320}
                className="w-full h-full"
              /> */}
            </div>
            <div className="mt-2 text-[3.3333333333333335vw] text-themeBlack font-bold xl:mt-8 xl:text-title3">
              {guideData?.img?.title}
            </div>
            <div className="dim opacity-0 font-chap text-themeBlack group-hover:opacity-100 transition ease-in-out duration-700">
              <p className="font-chap body2 opacity-70 group-hover:opacity-100 transition ease-in-out duration-700">
                Zara is a global fashion brand known for its fast-fashion
                approach, offering trendy and affordable clothing.
              </p>
            </div>
          </div>
          <dd className="mt-2">
            컴포넌트 : <span className="extag">ListCol4</span>
          </dd>
          <dt className="body1">Pc : 3열 / Mo : 2열</dt>
          <dd className="mt-2">
            컴포넌트 : <span className="extag">ListCol3</span>
          </dd>
          <dt className="h3">Pagination</dt>
          <dd></dd>
        </dl>
      </div>
    </>
  );
}
