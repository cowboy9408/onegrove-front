import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";
export default function ListCol3({ data, path }) {
  return (
    <div
      className={`grid grid-cols-1 gap-y-5 mx-auto xl:grid-cols-3 xl:gap-x-5 xl:gap-y-[56px] `}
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
              className={`relative aspect-[552/320] ${item.close ? "closed" : ""}`}
            >
              <Image
                src={`${item?.img ? item.img : imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={552}
                height={320}
                className="w-full h-full"
              />
            </div>
            <div className="mt-2 xl:mt-5">
              <p className="font-semibold xl:text-[22px] text-themeBlack break-keep">
                {item?.title}
              </p>
              <p className="text-[12px] xl:mt-1 text-themeGray82 xl:text-[14px]">
                {item?.date}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
