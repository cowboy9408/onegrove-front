import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";
export default function ListCol3({ data, path }) {
  return (
    <div
      className={`grid grid-cols-1 gap-y-8 mx-auto lg:grid-cols-3 lg:gap-x-5 lg:gap-y-[56px] `}
    >
      {data?.map((item, index) => {
        // 임시 이미지
        const imgUrl = `/images/lifestyle/list-img-0${item.id}.png`;
        return (
          <Link
            key={index}
            data-id={item?.id}
            className={`group relative`}
            href={`${path}/${item.id}`}
          >
            {/*{item.id}*/}
            <div
              className={`relative aspect-[387/260] bg-themeLGrey overflow-hidden ${item.close ? "closed" : ""}`}
            >
              <Image
                src={`${item?.img ? item.img : imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={387}
                height={260}
                className="w-full h-full object-contain scale-100 group-hover:scale-[115%] transition-all duration-500 ease-out"
              />
            </div>
            <div className="mt-4 lg:mt-5">
              <p className="text-f18 font-semibold lg:text-f20 text-themeBlack break-keep">
                {item?.title}
              </p>
              <div className="flex items-center lg:mt-1">
                <p className="text-themeGray82 font-semibold text-f14 lg:text-f16">
                  {item?.dday}
                </p>
                <p className="relative text-f12 text-themeGray82 lg:text-f16 lg:pl-[21px] before:content-[''] before:block before:absolute before:top-[50%] before:-translate-y-1/2 before:left-[10px] before:w-[1px] before:h-[12px] before:bg-themeGray82">
                  {item?.startDate}
                  {item?.endDate ? `~ ${item?.endDate}` : `~ ${item?.endInput}`}
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
