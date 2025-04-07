import Image from "next/image";
import "./style.scss";
import Link from "next/link";

export default function BottomList({ data }) {
  return (
    <div
      className={`grid grid-cols-${data?.list?.length} mx-auto lg:px-[20px] lg:w-[1760px] lg:gap-[28px] box-border`}
    >
      {data.list.map((item, index) => (
        <Link
          key={index}
          to={`/${item?.id}`}
          href={`/${item?.id}`}
          className="w-full h-full"
        >
          <div className="w-full h-full lg:max-w-[846px] lg:max-h-[640px] overflow-hidden">
            <Image
              src={item?.src}
              alt={item?.title}
              width={846}
              height={640}
              className="w-full"
            />
          </div>
          <p className="text-title3">{item.title}</p>
          <p className="text-body1">{item.desc}</p>
          <div className="button-basic bg-themeBlack lg:mt-[20px]">
            <div className="txt">Read more</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
