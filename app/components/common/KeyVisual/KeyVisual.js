import Image from "next/image";
import "./style.scss";

export default function KeyVisual({ data }) {
  console.log("KeyVisual data:", data);
  return (
    <div className="key-visual">
      <div className="text-area">
        <h1 className="text-[32px] xl:text-[56px] opacity-70 font-chap ">
          {data?.img?.title}
        </h1>
        <h2 className="text-[14px] xl:text-[22px] xl:mt-2.5">
          {data?.img?.subtitle}
        </h2>
        {/*<h2 className="text-[14px] lg:text-[22px] lg:mt-2.5 visible lg:hidden">*/}
        {/*  {data?.img?.MoSubtitle}*/}
        {/*</h2>*/}
      </div>
      <Image
        src={data?.img?.src}
        alt={data?.img?.alt || ""}
        width={1920}
        height={958}
      />
      {/*todo 이미지 딤 버전이 달라서 추후 작업 후 반영 예정  모바일이랑 피시랑 분기되어있어요 ! */}
      {/*<Image*/}
      {/*  src={data?.img?.src}*/}
      {/*  alt={data?.img?.alt || ""}*/}
      {/*  width={1920}*/}
      {/*  height={958}*/}
      {/*/>*/}
    </div>
  );
}
