import KeyVisual from "@/app/components/common/KeyVisual/page";
import Pagination from "@/app/components/common/Pagination/page";
import ListCol4 from "@/app/components/common/ListCol4/page";

const guideData = {
  img: {
    src: "/images/lifestyle/lifestyle_bg.png",
    alt: "lifestyle",
    title: "Lifestyle",
    subtitle: "편안한 쇼핑과 휴식을 제공하는 복합공간",
  },
  list: [
    {
      id: 1,
      title: "VIPS",
      img: "/images/lifestyle/list-img-01.png",
    },
    {
      id: 2,
      title: "ZARA",
      img: "/images/lifestyle/list-img-02.png",
    },
    {
      id: 3,
      title: "LUSH",
      img: "/images/lifestyle/list-img-03.png",
    },
    {
      id: 4,
      title: "MUJI",
      img: "/images/lifestyle/list-img-04.png",
    },
  ],
};

export default function Guide() {
  return (
    <>
      <div className="flex w-full">
        <div className="flex-1">
          <dl>
            <dt className="body1">key Visual</dt>
            <dd className="mt-2">
              <KeyVisual data={guideData} />
            </dd>

            <dt className="body1 mt-10">Pc : 4열 list / Mo:</dt>
            <dd className="mt-2">
              <ListCol4 data={guideData.list} />
            </dd>

            <dt className="body1 mt-10">Pagination</dt>
            <dd className="mt-2">
              <Pagination />
            </dd>
          </dl>
        </div>
      </div>
    </>
  );
}
