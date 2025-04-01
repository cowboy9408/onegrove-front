import Pagination from "@/app/components/common/Pagination/page";

const guideData = {
  img: {
    src: "/images/lifestyle/lifestyle_bg.png",
    alt: "lifestyle",
    title: "Lifestyle",
    subtitle: "편안한 쇼핑과 휴식을 제공하는 복합공간",
  },
};

export default function ListGuide() {
  return (
    <>
      <div className="flex w-full">
        <div className="flex-1">
          <p className="body1"></p>
          <dl>
            <dt className="h3">Pagination</dt>
            <dd>
              <Pagination pageable currentPageNo="1" color={"white"} />
            </dd>
            <dt className="h3">Pc : 4열 list / Mo: 디자인 시안 미정 </dt>
            <dd></dd>
          </dl>
        </div>
      </div>
    </>
  );
}
