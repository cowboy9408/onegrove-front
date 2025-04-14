import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing";
export default function lineBanner({ data, large }) {
  // 추후 변경 예정
  return (
    <div className={`line-banner ${large ? "large" : ""}`}>
      <Link href={data?.url} className="block w-full h-full">
        <div className="banner-detail">
          <div className="desc-wrap">
            <div className="title font-chap ">{data?.title}</div>
            <div className="desc ">{data?.title}</div>
          </div>
          <button className="button-basic bg-themeLGrey">
            <span className="txt text-themeBlack ">Plan your visit</span>
          </button>
        </div>
        <div className="img-area">
          <Image src={data?.src} alt={data?.alt} width={1920} height={190} />
        </div>
      </Link>
    </div>
  );
}
