import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";
export default function lineBanner({ data }) {
  return (
    <div
      className={`relative z-[1] line-banner ${data?.type === "B" ? "large" : ""}`}
    >
      <Link href={data?.url} className="block w-full h-full">
        <div className="banner-detail">
          <div className="desc-wrap">
            <div className="title font-chap ">{data?.title}</div>
            <div className="desc ">{data?.subTitle}</div>
          </div>
          <button className="button-basic group bg-themeWhite hover:bg-themeBlack">
            <span className="txt text-themeBlack group-hover:text-themeWhite !font-semibold">
              Plan Your Visit
            </span>
          </button>
        </div>
        <div className="img-area">
          {/*pc*/}
          <Image
            src={data?.pcImg?.path}
            alt={data?.pcImg?.originalName}
            width={1920}
            height={`${data?.type === "B" ? 240 : 190}`}
            className="lg:block hidden"
          />
          {/*mo*/}
          <Image
            src={data?.moImg?.path}
            alt={data?.moImg?.originalName}
            width={360}
            height={`${data?.type === "B" ? 172 : 132}`}
            className="lg:hidden block"
          />
        </div>
      </Link>
    </div>
  );
}
