import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";
export default function ListCol3({ data, path }) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-5 gap-y-10 mx-auto xl:grid-cols-3 xl:gap-x-[32px] xl:gap-y-[80px] gap-1 `}
    >
      {data?.map((item, index) => {
        // 임시 이미지
        const imgUrl = `/images/lifestyle/list-img-0${item.id}.png`;
        return (
          <Link
            key={index}
            data-id={item?.id}
            className="group relative"
            href={`${path}/${item.id}`}
          >
            {/*{item.id}*/}
            <div className="aspect-[552/320]">
              <Image
                src={`${item?.img ? item.img : imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={552}
                height={320}
                className="w-full h-full"
              />
            </div>
            <div className="mt-2 xl:mt-8 xl:min-h-[130px]">
              <p className=" font-bold xl:text-title3 text-themeBlack">
                {item?.title}
              </p>
              <p className="mt-1 text-themeGray82 xl:text-body3">
                {item?.date}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
