import Image from "next/image";
import { Link } from "@/i18n/routing";
import "./style.scss";
export default function BoardList({ data, path }) {
  console.log(data);
  return (
    <div className="mt-10 px-5 lg:mt-[52px] w-full max-w-[1320px] mx-auto h-fit overflow-hidden border-b border-themeWhite">
      {data?.map((item, index) => {
        // 임시 이미지
        const imgUrl = `${item?.thumbImgPcPath}`;
        return (
          <Link
            key={index}
            data-id={item?.id}
            className="flex w-full overflow-hidden border-t border-themeWhite py-4 px-2 gap-4 lg:py-5 lg:px-10 lg:gap-5 items-center"
            href={`${path}/${item.id}`}
          >
            <div className="flex-[0_1_calc(100%-116px)] lg:flex-[0_1_calc(100%-248px)]  overflow-hidden">
              <div className="w-fit p-[1px_8px] lg:p-[3px_7px] bg-themeWhite box-border text-f12 text-themeGrey font-medium ">
                {item?.category}
              </div>
              <p className="mt-2 text-f14 lg:text-f22  text-ellipsis break-all font-semibold text-themeBlack lg:mt-2.5 line-clamp-2 lg:line-clamp-1 ">
                {item?.title}
              </p>
              <p className="mt-1 text-f12 lg:mt-1 text-themeGray82 lg:text-f14">
                {item?.publishDate}
              </p>
            </div>
            <div
              className={`relative flex-1 w-full min-w-[100px] h-[67px] lg:min-w-[208px] lg:h-[140px] bg-themeWhite `}
            >
              {/*pc*/}
              <Image
                src={`${item?.thumbImgPcPath}`}
                alt={"img"}
                width={208}
                height={140}
                className="w-full h-full object-cover hidden lg:block"
              />
              {/*모바일*/}
              <Image
                src={`${item?.thumbImgMoPath}`}
                alt={"img"}
                width={100}
                height={67}
                className="w-full h-full object-cover lg:hidden block"
              />
            </div>
          </Link>
        );
      })}
    </div>
  );
}
