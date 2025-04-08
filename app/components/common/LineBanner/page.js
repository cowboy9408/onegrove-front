import Image from "next/image";
import "./style.scss";
import Link from "next/link";
export default function lineBanner({ data }) {
  // 추후 변경 예정
  return (
    <div className="line-banner w-[100%] mx-auto box-border lg:px-[100px]">
      <Link href={"/"} className="block w-full h-full">
        <div className="banner-detail">
          <div className="desc-wrap">
            <div className="title font-chap ">{data?.title}</div>
            <div className="desc ">{data?.title}</div>
          </div>
          <button className="button-basic bg-themeLGrey ">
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
