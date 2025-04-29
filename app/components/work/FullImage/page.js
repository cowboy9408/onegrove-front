import Image from "next/image";
import "./style.scss";
import Link from "next/link";

export default function FullImage({ data }) {
  return (
    <div className="fullimage relative z-[1] xl:max-h-[800px] overflow-hidden">
      <div className="text-area flex flex-col xl:flex-row justify-between content-end items-start xl:items-end">
        <div>
          <h1 className="text-left text-[20px] xl:text-[30px] opacity-70 font-chap leading-[120%]">
            {data?.img?.title}
          </h1>
          <h2 className="text-left text-[18px] font-bold xl:text-[26px] mt-[8px] xl:mt-[12px] leading-[150%]">
            {data?.img?.subtitle}
          </h2>
          {/*<h2 className="text-[14px] lg:text-[22px] lg:mt-2.5 visible lg:hidden">*/}
          {/*  {data?.img?.MoSubtitle}*/}
          {/*</h2>*/}
          <h3 className="text-left text-[12px] xl:text-[16px] xl:mt-[12px] text-white whitespace-pre-line leading-[150%] break-keep">
            {data?.img?.description}
          </h3>
        </div>
        <div>
          { data?.img?.title === 'LEASING' ? (
            <Link
              className="button-basic bg-themeWhite mt-[20px] lg:mt-12 inline-block relative border-0 outline-0 overflow-hidden txt text-themeBlack !pt-[3px] !pb-[4px] xl:!pt-[4px] ease-in-out duration-100 transition
                before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeBlack before:z-0
                hover:text-themeWhite hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all
              "
              href={data?.img?.url}
              target="_blank"
              download={data?.img?.url}
              rel="noreferrer"
            >
              <span className="txt relative z-1">{data?.img?.button}</span>
            </Link>
          ) : (
            <button className="button-basic bg-themeWhite mt-[20px] lg:mt-12 inline-block relative border-0 outline-0 overflow-hidden txt text-themeBlack !pt-[3px] !pb-[4px] xl:!pt-[4px] ease-in-out duration-100 transition
              before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeBlack before:z-0
              hover:text-themeWhite hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all
            ">
              <span className="txt relative z-1">{data?.img?.button}</span>
            </button>
          )}
          
        </div>
        
      </div>
      <Image
        src={data?.img?.src}
        alt={data?.img?.alt || ""}
        width={1920}
        height={958}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
