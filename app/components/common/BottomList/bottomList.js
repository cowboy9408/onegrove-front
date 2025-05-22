import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";

export default function BottomList({ data, title, subtitle }) {
  //
  return (
    <div
      className={
        "bottom-list px-5 w-full mt-[100px] xl:mt-[150px] xl:max-w-[1280px] xl:px-5 xl:mx-auto box-border"
      }
    >
      <h3
        className={`font-chap text-center text-f24 border-box xl:text-f32 text-themeBlack`}
      >
        {title || data?.title}
      </h3>
      {subtitle && (
        <h4
          className={`text-center text-f14 mt-[4px] xl:text-f18 xl:mt-0 text-themeBlack font-medium`}
        >
          {subtitle || data?.subTitle}
        </h4>
      )}
      <div
        className={`grid grid-cols 1  ${
          (data?.list || data).length === 2
            ? "xl:grid-cols-2 !gap-[32px]"
            : (data?.list || data).length === 3
              ? "xl:grid-cols-3"
              : "xl:grid-cols-3"
        } mx-auto gap-[50px] mt-[40px] box-border xl:mt-[56px]  xl:gap-[20px]   `}
      >
        {(data?.list || data).map((item, index) => (
          <Link
            key={index}
            href={item?.url}
            //href={`/`}
            className="w-full h-full group"
          >
            <div
              className={`${
                (data?.list || data).length === 2
                  ? "aspect-[590/396]  xl:max-w-[846px]  xl:max-h-[640px]"
                  : (data?.list || data).length === 3
                    ? "aspect-[387/260] xl:max-w-[555px]  xl:max-h-[372px]"
                    : "xl:grid-cols-3"
              }
                relative w-full h-fit overflow-hidden`}
            >
              <Image
                src={item?.src}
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
                  className={`block w-fit px-2 py-1 leading-[1] xl:leading-[1.5] h-5 bg-themeWhite text-themeGrey box-border text-f12  xl:p-[3px_7px]  xl:h-6 font-medium `}
                >
                  {item?.flag}
                </span>
              )}
              <p
                className={`mt-[8px] text-f18 font-semibold text-themeBlack xl:text-f22 break-keep xl:mt-[12px]`}
              >
                {item.title}
              </p>
              {item?.desc && (
                <p className="mt-[2px] text-f14 xl:text-f18 text-themeGray82 break-keep line-clamp-2 leading-[150%] xl:mt-0 ">
                  {item.desc}
                </p>
              )}
              {item?.date && (
                <p className="mt-[2px] text-f14 xl:text-f16 text-themeGray82 break-keep line-clamp-2 leading-[150%] xl:mt-0">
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
