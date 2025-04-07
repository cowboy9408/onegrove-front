import Image from "next/image";
import "./style.scss";
import Link from "next/link";
import { log } from "next/dist/server/typescript/utils";
export default function ListCol4({ data }) {
  return (
    <div
      className={`grid lg:grid-cols-4 lg:gap-x-[30px] lg:gap-y-[60px] gap-1`}
    >
      {data?.map((item, index) => {
        // 임시 이미지
        const imgUrl = `/images/lifestyle/list-img-0${item.id}.png`;
        return (
          <Link
            to={`/detail/${item.id}`}
            key={index}
            data-id={item?.id}
            className="group relative"
            href={`/detail/${item.id}`}
          >
            {item.id}
            <div className="aspect-[407.5/494]">
              <Image
                src={`${item?.img ? item.img : imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={407.5}
                height={494}
                className="h-full"
              />
            </div>
            <div className="title3 text-themeBlack lg:mt-8">{item?.title}</div>
            <div className="dim invisible font-chap text-white group-hover:visible ease-in-out duration-1400">
              <p className="font-chap body2">
                Zara is a global fashion brand known for its fast-fashion
                approach, offering trendy and affordable clothing.
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
