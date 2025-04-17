import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";

export default function BigBanner({ data }) {
  // 추후 변경 예정
  return (
    <div className="flex justify-between flex-col xl:flex-row xl:items-center items-center mx-auto px-5 box-border xl:max-w-[1320px] pt-[60px] pb-0 xl:pt-[147px] xl:pb-0 gap-[24px] xl:gap-[140px]">
      <div className="img-area xl:min-w-[625px]">
        <Image src={data?.src} alt={data?.alt} width={625} height={613} />
      </div>
      <div className="banner-desc max-w-full w-[640px]">
        <h2 className="font-chap tracking-chap64 text-[1.75rem] xl:text-h2 leading-none text-themeBlack">
          {data?.title}
        </h2>
        <p className="text-body3 xl:text-title2 font-bold text-themeBlack mt-3 xl:mt-7 whitespace-pre-line">
          {data?.semiTitle}
        </p>
        <p className="text-body5 xl:text-body1 text-themeGray82 mt-3 xl:mt-[5px] whitespace-pre-line">
          {data?.description}
        </p>
        <button className="button-basic group bg-themeBlack mt-5 xl:mt-12 mx-0 relative border-0 outline-0 overflow-hidden txt text-themeWhite !pt-0 !pb-[4px] ease-in-out duration-100 transition
          before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeWhite before:z-0
          hover:text-themeBlack hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all"
        
        >
          <Link href={data?.url} className="txt !text-themeWhite group-hover:!text-themeBlack relative z-1 mt-[3px] xl:mt-0">Read more</Link>
        </button>
      </div>
    </div>
  );
}
