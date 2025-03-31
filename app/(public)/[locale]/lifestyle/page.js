import KeyVisual from "@/app/components/common/KeyVisual/page";

const lifeStyleData = {
  img: {
    src: "/images/lifestyle/lifestyle_bg.png",
    alt: "lifestyle",
    title: "Lifestyle",
    subtitle: "편안한 쇼핑과 휴식을 제공하는 복합공간",
  },
};

export default function lifeStylePage() {
  return (
    <div className="mx-autolg:min-w-[1280px] lg:px-[20px] ">
      <KeyVisual data={lifeStyleData} />
    </div>
  );
}
