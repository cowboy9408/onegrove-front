import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";

export default function BigBanner({ data }) {
  // 추후 변경 예정
  if (!data) return <div></div>;

  return (
    <div className="flex justify-between flex-col lg:flex-row lg:items-center items-center mx-auto px-5 box-border lg:max-w-[1080px] pt-[60px] pb-0 lg:pt-[120px] lg:pb-0 gap-[24px] lg:gap-[120px]">
      <h2 className="block lg:hidden font-chap text-f24 lg:text-f36 leading-[150%] lg:leading-[120%] text-themeBlack">
        {data?.title}
      </h2>
      <div className="img-area w-full lg:min-w-[465px]">
        <Image
          src={data?.pcImg?.path}
          alt={data?.title}
          width={465}
          height={456}
          className="w-full max-h-[252px] sm:max-h-[504px] lg:max-h-none object-cover"
        />
      </div>
      <div className="banner-desc max-w-full w-[640px]">
        <h2 className="hidden lg:block font-chap tracking-chap64 text-f28 lg:text-f36 leading-[150%] lg:leading-[120%] text-themeBlack">
          {data?.title}
        </h2>
        <p className="text-f18 lg:text-f18 font-semibold lg:font-bold text-center lg:text-left text-themeBlack mt-[8px] lg:mt-[12px] whitespace-pre-line leading-[150%] lg:leading-[140%]"
          dangerouslySetInnerHTML={{ __html: data?.subTitle?.replaceAll("\\n", "\n") ?? "" }}
        ></p>
        <p className="text-f14 lg:text-f18 text-themeGray82 mt-[8px] lg:mt-[12px] text-center lg:text-left whitespace-pre-line leading-[150%] lg:leading-[150%]"
          dangerouslySetInnerHTML={{ __html: data?.content?.replaceAll("\\n", "\n") ?? "" }}
        ></p>
        <button
          className="button-basic group bg-themeBlack mt-5 lg:mt-[50px] mx-auto lg:mx-0 relative border-0 outline-0 overflow-hidden txt text-themeWhite !pt-0 !pb-[4px] ease-in-out duration-100 transition
          before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeWhite before:z-0
          hover:text-themeBlack hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all"
        >
          <Link
            href={`/whatson/${data?.contentCategoryCode === "ma0101" && ""}${data?.contentCategoryCode === "ma0102" && "stories/"}${data?.contentCategoryCode === "ma0103" && "pressmedia/"}${data.contentId}`}
            className="txt !text-themeWhite group-hover:!text-themeBlack relative z-1 mt-[3px] lg:mt-[4px] !font-semibold"
          >
            {data?.btnName || 'Button'}
          </Link>
        </button>
      </div>
    </div>
  );
}
