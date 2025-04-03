import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing"

export default function lineBanner({ data }) {
  // 추후 변경 예정
  return (
    <div className=" line-banner flex justify-between items-center w-[100%] mx-auto px-5 box-border ">
      <Link href={"/"}>
        <div className="img-area">
          <Image src={data?.src} alt={data?.alt} width={625} height={613} />
        </div>
        <div className="desc-area">
          <div className="title "></div>
          <div className="desc "></div>
          <button>Plan your visit</button>
        </div>
      </Link>
    </div>
  );
}
