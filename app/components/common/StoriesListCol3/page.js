import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";
export default function StoriesListCol3({ data, path }) {
  return (
    <div
      className={`grid grid-cols-1 gap-y-8 mx-auto lg:grid-cols-3 lg:gap-x-5 lg:gap-y-[56px] `}
    >
      {data?.map((item, index) => {
        console.log(item, item.thumbImg.path);
        // 임시 이미지
        const imgUrl = `${item?.thumbImg?.path}`;
        return (
          <Link
            key={index}
            data-id={item?.id}
            className={`w-full h-full group relative`}
            href={`${path}/${item?.id}`}
          >
            <div
              className={
                "relative w-full h-fit overflow-hidden aspect-[387/260] lg:max-w-[555px]  lg:max-h-[372px]"
              }
            >
              <Image
                src={`${item.thumbImg.path || imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={846}
                height={560}
                className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] w-full h-full object-cover scale-100 group-hover:scale-110 transition duration-500 ease-out "
              />
            </div>

            <div className={`mt-[20px]`}>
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
            </div>
          </Link>
        );
      })}
    </div>
  );
}
