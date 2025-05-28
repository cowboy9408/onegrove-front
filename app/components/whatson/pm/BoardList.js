import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";
export default function BoardList({ data, path }) {
  return (
    <div className="mt-10 px-5 xl:mt-[52px] w-full max-w-[1320px] mx-auto h-fit overflow-hidden border-b border-themeWhite">
      {data?.map((item, index) => {
        // 임시 이미지
        // const imgUrl = `/images/lifestyle/list-img-0${item.id}.png`;
        const imgUrl = `${item?.thumbImgPcPath}`;
        return (
          <Link
            key={index}
            data-id={item?.id}
            className="flex border-t border-themeWhite py-4 px-2 gap-4 xl:py-5 xl:px-10 xl:gap-5 items-center"
            href={`${path}/${item.id}`}
          >
            {/*{item.id}*/}

            <div className="flex-1">
              <div className="w-fit p-[1px_8px] xl:p-[3px_7px] bg-themeWhite box-border text-f12 text-themeGrey font-medium ">
                {item?.category}
              </div>
              <p className="mt-2 text-f14 font-semibold xl:text-f22 text-themeBlack break-keep xl:mt-2.5 line-clamp-2 xl:line-clamp-1">
                {item?.title}
              </p>
              <p className="mt-1 text-f12 xl:mt-1 text-themeGray82 xl:text-f14">
                {item?.publishDate}
              </p>
            </div>
            <div
              className={`relative w-full max-w-[100px] h-[67px] xl:max-w-[208px] xl:h-[140px] bg-themeWhite ${item.close ? "closed" : ""}`}
            >
              <Image
                src={`${item?.img ? item.img.src : imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={208}
                height={140}
                className="w-full h-full object-contain"
              />
            </div>
          </Link>
          // <Link
          //     key={index}
          //     data-id={item?.id}
          //     className={`group relative`}
          //     href={`${path}/${item.id}`}
          //   >
          //     {item.id}
          //     <div
          //       className={`relative aspect-[387/260] ${item.close ? "closed" : ""}`}
          //     >
          //       <Image
          //         src={`${item?.img ? item.img : imgUrl}`}
          //         alt={`${item?.img ? "img" : "local img"}`}
          //         width={387}
          //         height={260}
          //         className="w-full h-full"
          //       />
          //     </div>
          //     <div className="mt-4 xl:mt-5">
          //       <p className="text-f18 font-semibold xl:text-f20 text-themeBlack break-keep">
          //         {item?.title}
          //       </p>
          //       <p className="text-f12 xl:mt-1 text-themeGray82 xl:text-f14">
          //         {item?.date}
          //       </p>
          //     </div>
          //   </Link>
        );
      })}
    </div>
  );
}
