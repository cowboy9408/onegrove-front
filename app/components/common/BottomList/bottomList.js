import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";

export default function BottomList({ data, title }) {
  //
  return (
    <div
      className={
        "bottom-list px-5 w-full xl:max-w-[1280px] xl:px-10 xl:mx-auto"
      }
    >
      <h3
        className={`font-chap text-center text-[20px] border-box xl:text-[30px] `}
      >
        {title || data?.title}
      </h3>
      <div
        className={`grid grid-cols 1  ${
          (data?.list || data).length === 2
            ? "xl:grid-cols-2"
            : (data?.list || data).length === 3
              ? "xl:grid-cols-3"
              : "xl:grid-cols-3"
        } mx-auto gap-[32px] mt-[40px] box-border xl:mt-[56px]  xl:gap-[28px]   `}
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
                  ? "aspect-[846/560]  xl:max-w-[846px]  xl:max-h-[640px]"
                  : (data?.list || data).length === 3
                    ? "aspect-[555/372] xl:max-w-[555px]  xl:max-h-[372px]"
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

            <div className={`mt-[24px] xl:mt-5`}>
              {item?.flag && (
                <span
                  className={`block w-fit px-2 py-1 leading-[1] xl:leading-[1.5] h-5 bg-themeWhite text-themeGrey box-border text-[12px]  xl:p-[3px_7px]  xl:h-6 font-medium `}
                >
                  {item?.flag}
                </span>
              )}
              <p
                className={`mt-2 text-[18px] font-semibold text-themeBlack xl:text-[22px] break-keep  xl:mt-[8px]`}
              >
                {item.title}
              </p>
              {item?.desc && (
                <p className="mt-1 text-[16px] xl:text-[18px] text-themeGray82 break-keep line-clamp-2 leading-[150%] xl:mt-[5px] xl:mt-0 ">
                  {item.desc}
                </p>
              )}
              {item?.date && (
                <p className="mt-1 text-[12px] xl:text-[14px] text-themeGray82 break-keep line-clamp-2 leading-[150%] xl:mt-[2px] ">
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
