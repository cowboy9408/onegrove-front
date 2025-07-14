import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";

export default function BottomList({ data, title, subtitle, path, maxLength }) {
  if (!data || data.length === 0) {
    return <></>;
  }
  console.log(path);
  // console.log(data);
  // if (data?.length < 1) {
  //   return <></>;
  // }

  return (
    <div
      className={
        "bottom-list px-5 w-full mt-[100px] lg:mt-[150px] max-w-[1280px] lg:px-5 lg:mx-auto box-border"
      }
    >
      <h3
        className={`font-chap text-center text-f24 border-box lg:text-f32 text-themeBlack`}
      >
        {title || data?.title}
      </h3>
      {subtitle && (
        <h4
          className={`text-center text-f14 mt-[4px] lg:text-f18 lg:mt-0 text-themeBlack font-medium`}
        >
          {subtitle || data?.subTitle}
        </h4>
      )}
      <div
        className={`grid grid-cols 1  ${
          maxLength === 2
            ? "lg:grid-cols-2 !gap-[32px]"
            : maxLength === 3
              ? "lg:grid-cols-3"
              : "lg:grid-cols-3"
        } mx-auto gap-[50px] mt-[40px] box-border lg:mt-[56px]  lg:gap-[20px]   `}
      >
        {data?.map((item, index) => (
          <Link
            key={index}
            data-id={item?.id}
            className={`w-full h-full group relative`}
            href={
              path === ""
                ? `/whatson/${item?.id}`
                : path === "whatson"
                  ? `${item?.id}`
                  : path?.includes("stories")
                    ? `${path}/${item?.id}`
                    : `/whatson/${item?.id}`
            }
          >
            <div
              className={`${
                maxLength === 2
                  ? "aspect-[590/396]  lg:max-w-[846px]  lg:max-h-[640px]"
                  : maxLength === 3
                    ? "aspect-[387/260] lg:max-w-[555px]  lg:max-h-[372px]"
                    : "aspect-[387/260] lg:max-w-[555px]  lg:max-h-[372px]"
              }
                relative w-full h-fit overflow-hidden`}
            >
              <Image
                src={item?.thumbImg}
                alt={item?.title}
                width={846}
                height={560}
                className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] w-full h-full object-cover scale-100 group-hover:scale-110 transition duration-500 ease-out "
              />
            </div>

            <div className={`mt-[20px]`}>
              {/*todo inside 케이스 업데이트 필요함*/}
              {/*{path === "details" &&} */}
              <span
                className={`block w-fit px-2 py-1 leading-1 lg:leading-[1.5] h-5 bg-themeWhite text-themeGrey box-border text-f12  lg:p-[3px_7px]  lg:h-fit font-medium `}
              >
                {item.category ? item.category : "Event&Promotion"}
              </span>
              <p
                className={`mt-[8px] text-f18 font-semibold text-themeBlack lg:text-f22 lg:mt-[12px] text-ellipsis line-clamp-2 break-keep `}
              >
                {item.title}
              </p>
              {item?.startDate && (
                <div className="flex items-center lg:mt-1">
                  {item?.dday !== null && item?.dday !== "" && (
                    <p className="relative text-themeGray82 font-semibold text-f14 align-middle lg:text-f16 pr-[21px] after:content-[''] after:block after:absolute after:top-[50%]  after:-translate-y-[calc(50%)]  lg:after:-translate-y-[calc(50%+1px)] after:right-[10px] after:w-[1px] after:h-[12px] after:bg-themeGray82 ">
                      {item?.dday}
                    </p>
                  )}

                  <p className=" text-f14 align-middle text-themeGray82 lg:text-f16 ">
                    {item?.startDate}
                    {/* {item?.endDate ? item?.endDate : `~ ${item?.endInput}`} */}
                    {item?.endDate
                      ? `~ ${item?.endDate}`
                      : `~ ${item?.endInput}`}
                  </p>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
