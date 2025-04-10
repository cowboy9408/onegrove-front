import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";
export default function ListCol4({ data, path }) {
  console.log(path, 123);
  return (
    <div
      className={`grid grid-cols-2 gap-x-5 gap-y-10 mx-auto xl:grid-cols-4 xl:gap-x-[30px] xl:gap-y-[60px] gap-1`}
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
            <div className="aspect-[407.5/494]">
              <Image
                src={`${item?.img ? item.img : imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={407.5}
                height={494}
                className="w-full h-full opacity-100 group-hover:opacity-0 transition duration-700 ease-in-out"
              />
            </div>
            <div className="mt-2 text-[3.3333333333333335vw] text-themeBlack font-bold xl:mt-8 xl:text-title3">
              {item?.title}
            </div>
            <div className="dim opacity-0 font-chap text-themeBlack group-hover:opacity-100 transition ease-in-out duration-700">
              <p className="font-chap body2 opacity-70 group-hover:opacity-100 transition ease-in-out duration-700">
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
