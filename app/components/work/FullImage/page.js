import Image from "next/image";
import "./style.scss";
import Link from "next/link";

export default function FullImage({ data }) {
  return (
    <div
      className={`fullimage relative z-[1]  lg:max-h-[800px] overflow-hidden bg-[#151418] ${data?.img?.alt === "Leasing" ? "pb-[230px] lg:pb-0" : "pb-0"}`}
    >
      <div className="text-area flex flex-col lg:flex-row justify-between content-end items-start lg:items-end !bottom-[43px] lg:!bottom-[100px]">
        <div>
          <h1 className="text-left text-f20 lg:text-f24 opacity-70 font-chap leading-[120%]">
            {data?.img?.title}
          </h1>
          <h2 className="text-left text-f18 font-bold lg:text-f26 mt-[8px] lg:mt-[12px] leading-[150%]">
            {data?.img?.subtitle}
          </h2>
          <h3 className="text-left text-f14 lg:text-f16 mt-[4px] lg:mt-[12px] text-white whitespace-pre-line leading-[150%] break-keep opacity-80">
            {data?.img?.description}
          </h3>
        </div>
        <div>
          {data?.img?.title === "Leasing" ? (
            <Link
              className="button-basic bg-themeWhite mt-[20px] lg:mt-12 inline-block relative border-0 outline-0 overflow-hidden txt text-themeBlack !pt-[3px] !pb-[4px] lg:!pt-[4px] ease-in-out duration-100 transition
                before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeBlack before:z-0
                hover:text-themeWhite hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all
              "
              href={data?.img?.url || "/work"}
              target="_blank"
              download={data?.img?.url || undefined}
              rel="noreferrer"
            >
              <span className="txt relative z-1 !font-semibold">
                {data?.img?.button}
              </span>
            </Link>
          ) : (
            data?.url !== "" && (
              <Link
                href={String(data?.url)}
                className="button-basic bg-themeWhite mt-[20px] lg:mt-12 inline-block relative border-0 outline-0 overflow-hidden txt text-themeBlack !pt-[3px] !pb-[4px] lg:!pt-[4px] ease-in-out duration-100 transition
              before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeBlack before:z-0
              hover:text-themeWhite hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all
            "
              >
                <span className="txt relative z-1 !font-semibold">
                  {data?.img?.button}
                </span>
              </Link>
            )
          )}
        </div>
      </div>
      <Image
        src={data?.img?.src2 || ""}
        alt={data?.img?.alt || ""}
        width={1920}
        height={958}
        className={`w-full lg:h-full lg:min-h-[360px] object-cover lg:hidden block ${data?.img?.alt === "Leasing" ? "h-[180px] sm:h-[360px] object-center" : "h-[410px] sm:h-[590px] object-top"}`}
      />

      <Image
        src={data?.img?.src || ""}
        alt={data?.img?.alt || ""}
        width={1920}
        height={958}
        className={`w-full h-[180px] sm:h-[360px] lg:h-full lg:min-h-[360px] object-cover lg:block hidden`}
      />
    </div>
  );
}
