import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";

export default function BigBanner({ data }) {
  // 추후 변경 예정
  return (
    <div className="flex justify-between flex-col xl:flex-row xl:items-center items-center mx-auto px-5 box-border xl:max-w-[1080px] pt-[60px] pb-0 xl:pt-[120px] xl:pb-0 gap-[24px] xl:gap-[120px]">
      <h2 className="block xl:hidden font-chap tracking-chap64 text-f24 xl:text-f36 leading-[150%] xl:leading-[120%] text-themeBlack">
        {data?.title}
      </h2>
      <div className="img-area w-full xl:min-w-[465px]">
        <Image src={data?.src} alt={data?.alt} width={465} height={456} className="w-full max-h-[252px] sm:max-h-[504px] xl:max-h-none object-cover" />
      </div>
      <div className="banner-desc max-w-full w-[640px]">
        <h2 className="hidden xl:block font-chap tracking-chap64 text-f28 xl:text-f36 leading-[150%] xl:leading-[120%] text-themeBlack">
          {data?.title}
        </h2>
        <p className="text-f24 xl:text-f18 font-semibold xl:font-bold text-center xl:text-left text-themeBlack mt-[8px] xl:mt-[12px] whitespace-pre-line leading-[150%] xl:leading-[140%]">
          {data?.semiTitle}
        </p>
        <p className="text-f14 xl:text-f18 text-themeGray82 mt-[8px] xl:mt-[12px] text-center xl:text-left whitespace-pre-line leading-[150%] xl:leading-[150%]">
          {data?.description}
        </p>
        <button
          className="button-basic group bg-themeBlack mt-5 xl:mt-[50px] mx-auto xl:mx-0 relative border-0 outline-0 overflow-hidden txt text-themeWhite !pt-0 !pb-[4px] ease-in-out duration-100 transition
          before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeWhite before:z-0
          hover:text-themeBlack hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all"
        >
          <Link
            href={data?.url}
            className="txt !text-themeWhite group-hover:!text-themeBlack relative z-1 mt-[3px] xl:mt-[4px]"
          >
            Read more
          </Link>
        </button>
      </div>
    </div>
  );
}
