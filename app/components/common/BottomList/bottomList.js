import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";

export default function BottomList({ data, title, subtitle }) {
  console.log(data, 123123213123);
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
          (data?.list || data).length === 2
            ? "lg:grid-cols-2 !gap-[32px]"
            : (data?.list || data).length === 3
              ? "lg:grid-cols-3"
              : "lg:grid-cols-3"
        } mx-auto gap-[50px] mt-[40px] box-border lg:mt-[56px]  lg:gap-[20px]   `}
      >
        {(data?.list || data).map((item, index) => (
          <Link
            key={index}
            data-id={item?.id}
            className={`w-full h-full group relative`}
            href={`whatson/${item.id}`}
          >
            <div
              className={`${
                (data?.list || data).length === 2
                  ? "aspect-[590/396]  lg:max-w-[846px]  lg:max-h-[640px]"
                  : (data?.list || data).length === 3
                    ? "aspect-[387/260] lg:max-w-[555px]  lg:max-h-[372px]"
                    : "lg:grid-cols-3"
              }
                relative w-full h-fit overflow-hidden`}
            >
              <Image
                src={item?.thumbImg}
                alt={item?.title}
                width={846}
                height={560}
                className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] w-full h-full object-fill scale-100 group-hover:scale-110 transition duration-500 ease-out "
              />
              {/* todo h-full 케이스 제거 리스트 페이지와 하단 리스트 이미지 사이즈가 상이하여 임시로 삽입한 클래스입니다. 추후 제거 예정입니다. 참고 부탁드립니다.*/}
            </div>

            <div className={`mt-[20px]`}>
              {item?.flag && (
                <span
                  className={`block w-fit px-2 py-1 leading-[1] lg:leading-[1.5] h-5 bg-themeWhite text-themeGrey box-border text-f12  lg:p-[3px_7px]  lg:h-6 font-medium `}
                >
                  {item?.flag}
                </span>
              )}
              <p
                className={`mt-[8px] text-f18 font-semibold text-themeBlack lg:text-f22 break-keep lg:mt-[12px]`}
              >
                {item.title}
              </p>
              <div className="flex items-center lg:mt-1">
                {item?.dday !== null ||
                  (item?.dday !== "" && (
                    <p className="relative text-themeGray82 font-semibold text-f14 align-middle lg:text-f16">
                      {/*  lg:pr-[21px] after:content-[''] after:block after:absolute after:top-[50%] after:-translate-y-[calc(50%-1px)] after:right-[10px] after:w-[1px] after:h-[12px] after:bg-themeGray82 */}
                      {item?.dday}
                    </p>
                  ))}

                <p className=" text-f12 align-middle text-themeGray82 lg:text-f16 ">
                  {item?.startDate}
                  {/* {item?.endDate ? item?.endDate : `~ ${item?.endInput}`} */}
                  {item?.endDate ? `~ ${item?.endDate}` : `~ ${item?.endInput}`}
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
