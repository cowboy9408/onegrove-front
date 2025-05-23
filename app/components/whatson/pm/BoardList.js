import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";
export default function BoardList({ data, path }) {
  return (
    <div className="mt-[100px] w-full max-w-[1280px] mx-auto h-fit overflow-hidden">
      {data?.map((item, index) => {
        // 임시 이미지
        const imgUrl = `/images/lifestyle/list-img-0${item.id}.png`;
        return (
          <Link
            key={index}
            data-id={item?.id}
            className="flex border-t border-themeGrayCC p-5 gap-5"
            //href={`/${item.id}`}
            href={"/"}
          >
            {/*{item.id}*/}
            <div className={`relative w-[150px] ${item.close ? "closed" : ""}`}>
              <Image
                src={`${item?.img ? item.img.src : imgUrl}`}
                alt={`${item?.img ? "img" : "local img"}`}
                width={387}
                height={260}
                className="w-full h-full"
              />
            </div>
            <div className="mt-4 xl:mt-5">
              <p className="text-f18 font-semibold xl:text-f20 text-themeBlack break-keep">
                {item?.title}
              </p>
              <p className="text-f12 xl:mt-1 text-themeGray82 xl:text-f14">
                {item?.date}
              </p>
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
