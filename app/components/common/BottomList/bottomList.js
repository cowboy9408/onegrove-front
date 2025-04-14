import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";

export default function BottomList({ data, title }) {
  return (
    <div>
      <h3 className="font-chap text-center text-[20px] border-box  xl:text-title1">
        {title}
      </h3>
      <div
        className={`grid grid-cols 1  ${
          data?.list?.length === 2
            ? "xl:grid-cols-2"
            : data?.list?.length === 3
              ? "xl:grid-cols-3"
              : "grid-cols-1"
        } mx-auto px-[20px] gap-[32px] mt-[32px] xl:mt-[80px] xl:max-w-[1760px] xl:gap-[28px] box-border `}
      >
        {data.list.map((item, index) => (
          <Link
            key={index}
            //href={`/${item?.id}`}
            href={`/`}
            className="w-full h-full group"
          >
            <div className="relative w-full h-fit aspect-[846/640] overflow-hidden xl:max-w-[846px] xl:max-h-[640px] ">
              <Image
                src={item?.src}
                alt={item?.title}
                width={846}
                height={640}
                className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] w-full scale-100 group-hover:scale-110 transition duration-500 ease-out "
              />
            </div>
            <p className="text-[18px] xl:text-title3 mt-[30px] font-bold text-themeblack">
              {item.title}
            </p>
            <p className="mt-1 text-[16px] xl:text-body1 text-themeGray82 xl:mt-0 ">
              {item.desc}
            </p>
            <div className="button-basic mt-[16px] bg-themeBlack xl:mt-[20px] ">
              <div className="txt">Read more</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
