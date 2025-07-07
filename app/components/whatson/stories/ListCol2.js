import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";
export default function ListCol2({ data, path }) {
  console.log(data, path);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10 px-5 lg:mt-[52px] w-full max-w-[1240px] mx-auto h-fit overflow-hidden ">
      {data?.map((item, index) => {
        // 임시 이미지
        const imgUrl = `${item?.thumbImg?.path}`;
        return (
          <Link
            key={index}
            data-id={item?.id}
            className="relative flex flex-col items-center justify-center w-full  min-h-[215px] h-full lg:max-w-[590px] lg:min-h-[396px]  py-4 px-2 gap-4 lg:p-10 lg:gap-5 group overflow-hidden box-border "
            href={`/whatson/stories/${item.id}`}
          >
            <div
              className={`absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex-1 w-full lg:w-[590px] lg:h-[396px] z-[1] 
              after:content-[''] after:block after:absolute after:top-1/2 after:-translate-y-1/2 after:-translate-x-1/2 after:left-1/2 after:w-full after:h-full after:bg-black after:opacity-30 
                object-contain opacity-100 scale-100 group-hover:scale-[105%] lg:group-hover:opacity-0 transition-all duration-700 ease-in-out`}
            >
              <Image
                src={`${item?.img ? item.img.src : imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={208}
                height={140}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="z-[2] w-fit group-hover:max-h-0 max-h-fit overflow-hidden transition-all duration-200 ease-in-out">
              <div className="w-fit p-[1px_8px] lg:p-[3px_7px] bg-themeWhite box-border text-f12 text-themeGrey font-medium mx-auto">
                {item?.category}
              </div>
              <p className="mt-2 lg:mt-3 text-f20 lg:text-f26 text-ellipsis break-all font-bold text-themeWhite line-clamp-2 box-border-box text-center">
                {item?.title}
              </p>
            </div>
            <p className="hidden max-h-0 mt-1 text-f18 lg:mt-1 text-themeGray82 lg:text-f18 group-hover:max-h-fit lg:line-clamp-4">
              {item?.description}
            </p>
          </Link>
        );
      })}
    </div>
  );
}
