import Image from "next/image";
import "./style.scss";

export default function BigBanner({ data }) {
  // 추후 변경 예정
  return (
    <div className="flex justify-between items-center w-[100%] mx-auto px-5 box-border lg:max-w-[1320px] lg:py-[147px] lg:gap-[140px]">
      <div className="img-area">
        <Image src={data?.src} alt={data?.alt} width={625} height={613} />
      </div>
      <div className="banner-desc">
        <h2 className="font-chap tracking-chap64  leading-none text-themeBlack">
          {data?.title}
        </h2>
        <p className="title2 text-themeBlack lg:mt-7 whitespace-pre-line">
          {data?.semiTitle}
        </p>
        <p className="body1 text-themeGray82 lg:mt-[5px] whitespace-pre-line">
          {data?.description}
        </p>
        <button className="button-basic bg-themeBlack mt-12">
          <span className="txt text-white">Read more</span>
        </button>
      </div>
    </div>
  );
}
