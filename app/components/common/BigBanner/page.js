import Image from "next/image";
import "./style.scss";

export default function BigBanner({ data }) {
  // 추후 변경 예정
  return (
    <div className="flex justify-between items-center w-[100%] mx-auto px-5 box-border xl:max-w-[1320px] xl:py-[147px] xl:gap-[140px]">
      <div className="img-area">
        <Image src={data?.src} alt={data?.alt} width={625} height={613} />
      </div>
      <div className="banner-desc">
        <h2 className="font-chap tracking-chap64 text-title2 lg:text-h2 leading-none text-themeBlack">
          {data?.title}
        </h2>
        <p className="title2 text-themeBlack xl:mt-7 whitespace-pre-line">
          {data?.semiTitle}
        </p>
        <p className="body1 text-themeGray82 xl:mt-[5px] whitespace-pre-line">
          {data?.description}
        </p>
        <button className="button-basic bg-themeBlack mt-12">
          <span className="txt text-white">Read more</span>
        </button>
      </div>
    </div>
  );
}
