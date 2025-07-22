import Image from "next/image";
import "./style.scss";
import Link from "next/link";

export default function FullImage({ data }) {
  console.log(data, "data.url");
  return (
    <div
      className={`fullimage relative z-[1]  xl:max-h-[800px] overflow-hidden bg-[#151418] ${data?.img?.alt === "OUTDOOR SPACE" ? "pb-0" : "pb-[230px] xl:pb-0"}`}
    >
      <div className="text-area flex flex-col xl:flex-row justify-between content-end items-start xl:items-end !bottom-[43px] xl:!bottom-[100px]">
        <div>
          <h1 className="text-left text-f20 xl:text-f24 opacity-70 font-chap leading-[120%]">
            {data?.img?.title}
          </h1>
          <h2 className="text-left text-f18 font-bold xl:text-f26 mt-[8px] xl:mt-[12px] leading-[150%]">
            {data?.img?.subtitle}
          </h2>
          <h3 className="text-left text-f14 xl:text-f16 mt-[4px] xl:mt-[12px] text-white whitespace-pre-line leading-[150%] break-keep opacity-80">
            {data?.img?.description}
          </h3>
        </div>
        <div>
          {data?.url ? (
            <Link
              href={data?.url}
              className="button-basic bg-themeWhite mt-[20px] lg:mt-12 inline-block relative border-0 outline-0 overflow-hidden txt text-themeBlack !pt-[3px] !pb-[4px] xl:!pt-[4px] ease-in-out duration-100 transition
              before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeBlack before:z-0
              hover:text-themeWhite hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all
            "
            >
              <span className="txt relative z-1 !font-semibold">
                {data?.img?.button}
              </span>
            </Link>
          ) : data?.img?.title === "Leasing" ? (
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
              <span className="txt relative z-1 !font-semibold">
                {data?.img?.button}
              </span>
            </Link>
          ) : (
            <button
              className="button-basic bg-themeWhite mt-[20px] lg:mt-12 inline-block relative border-0 outline-0 overflow-hidden txt text-themeBlack !pt-[3px] !pb-[4px] xl:!pt-[4px] ease-in-out duration-100 transition
              before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeBlack before:z-0
              hover:text-themeWhite hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all
            "
            >
              <span className="txt relative z-1 !font-semibold">
                {data?.img?.button}
              </span>
            </button>
          )}
        </div>
      </div>
      <Image
        src={data?.img?.src2}
        alt={data?.img?.alt || ""}
        width={1920}
        height={958}
        className={`w-full xl:h-full xl:min-h-[360px] object-cover xl:hidden block ${data?.img?.alt === "OUTDOOR SPACE" ? "h-[410px] sm:h-[590px] object-top" : "h-[180px] sm:h-[360px] object-center"}`}
      />

      <Image
        src={data?.img?.src}
        alt={data?.img?.alt || ""}
        width={1920}
        height={958}
        className={`w-full h-[180px] sm:h-[360px] xl:h-full xl:min-h-[360px] object-cover xl:block hidden`}
      />
    </div>
  );
}
