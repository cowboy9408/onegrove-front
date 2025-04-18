import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";

export default function BottomList({ data, title }) {
  return (
    <div className={"bottom-list px-5"}>
      <h3 className="font-chap text-center text-[20px]  border-box  xl:text-title1">
        {title || data?.title}
      </h3>
      <div
        className={`grid grid-cols 1  ${
          data?.list?.length === 2
            ? "xl:grid-cols-2"
            : data?.list?.length === 3
              ? "xl:grid-cols-3"
              : "xl:grid-cols-3"
        } mx-auto gap-[32px] mt-[40px] px-5 box-border xl:mt-[80px] xl:max-w-[1280x] xl:gap-[28px] xl:px-10  `}
      >
        {data?.list?.map((item, index) => (
          <Link
            key={index}
            href={item?.url}
            //href={`/`}
            className="w-full h-full group"
          >
            <div
              className={`${
                data?.list?.length === 2
                  ? "aspect-[846/560]  xl:max-w-[846px]  xl:max-h-[640px]"
                  : data?.list?.length === 3
                    ? "aspect-[555/372] xl:max-w-[555px]  xl:max-h-[372px]"
                    : "xl:grid-cols-3"
              }
                relative w-full h-fit overflow-hidden`}
            >
              <Image
                src={item?.src}
                alt={item?.title}
                width={data?.list?.length === 2 ? 846 : 555}
                height={data?.list?.length === 2 ? 560 : 372}
                className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] w-full object-fill scale-100 group-hover:scale-110 transition duration-500 ease-out "
              />
            </div>

            <div
              className={`mt-[24px] ${data?.list?.length === 3 ? "xl:mt-[30px]" : "xl:mt-[36px]"}`}
            >
              {item?.flag && (
                <span
                  className={`block w-fit px-2 py-1 leading-none  bg-themeWhite text-themeGrey box-border text-[12px] xl:text-[20px] xl:p-[8px_12px]`}
                >
                  {item?.flag}
                </span>
              )}
              <p
                className={`mt-2 text-[18px] font-bold text-themeBlack xl:text-title3 break-keep  ${data?.list?.length === 3 ? "xl:mt-[8px]" : "xl:mt-[20px]"}`}
              >
                {item.title}
              </p>
              {item?.desc && (
                <p className="mt-1 text-[16px] xl:text-[18px] text-themeGray82 break-keep line-clamp-2 xl:mt-[5px] ">
                  {item.desc}
                </p>
              )}
              {item?.date && (
                <p className="mt-1 text-[12px] xl:text-[14px] text-themeGray82 break-keep line-clamp-2 xl:mt-[5px] ">
                  {item.date}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
