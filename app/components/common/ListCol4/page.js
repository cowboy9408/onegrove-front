import Image from "next/image";
import "./style.scss";
import { Link } from "@/i18n/routing"
export default function ListCol4({ data }) {
  return (
    <div className={`grid lg:grid-cols-4 lg:ap-x-10 lg:gap-y-20`}>
      {data?.map((item, index) => {
        // 임시 이미지
        const imgUrl = `/images/lifestyle/list-img-0${item.id}.png`;
        return (
          <Link href={"/"} key={index} data-id={item?.id}>
            <Image
              src={`${item?.img ? item.img : imgUrl}`}
              alt={`${item?.img ? "img" : "local img"}`}
              width={400}
              height={476}
            />
            <div className="title3 text-themeBlack lg:mt-8">{item?.title}</div>
          </Link>
        );
      })}
    </div>
  );
}
