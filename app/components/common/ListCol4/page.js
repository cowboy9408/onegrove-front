import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";
export default function ListCol4({ data, path }) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-[20px] gap-y-[40px] mx-auto lg:grid-cols-4 lg:gap-x-[20px] lg:gap-y-[40px] gap-1`}
    >
      {data?.map((item, index) => {
        // 임시 이미지
        //const imgUrl = `/images/lifestyle/list-img-0${item.id}.png`;
        return (
          <Link
            key={index}
            data-id={item?.id}
            className="group relative"
            href={`${path}/${item.id}`}
          >
            {/*{item.id}*/}
            <div className="aspect-[407.5/494]">
              <Image
                src={`${item?.img}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={407.5}
                height={494}
                className="w-full h-full opacity-100 lg:group-hover:opacity-0 transition duration-700 ease-in-out"
              />
            </div>
            <div className="mt-2 text-f14 sm:text-[3.3333333333333335vw] text-themeBlack font-semibold lg:mt-[20px] lg:text-f20">
              {item?.title}
            </div>
            <div className="dim opacity-0 font-chap text-themeBlack group-hover:opacity-100 transition ease-in-out duration-700">
              <p className="font-chap lg:text-f18 opacity-70 group-hover:opacity-100 transition ease-in-out duration-700 whitespace-pre-line text-center leading-[150%]">
                {item?.description}
              </p>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
