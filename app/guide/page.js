import PageList from "@/app/guide/components/pageList";
import Guide from "@/app/guide/components/guide";
import FontGuide from "@/app/guide/components/FontGuide";
import Examples from "@/app/guide/components/Examples";
import ExamplesButton from "@/app/guide/components/ExamplesButton";
import Tab from "@/app/components/common/Tab/page";
import "./guide.css";
const tabData = [
  {
    id: 0,
    value: "list",
    title: "Path",
    contents: <PageList />,
  },
  {
    id: 1,
    value: "guide",
    title: "Guide",
    contents: <Guide />,
  },
  {
    id: 2,
    value: "fontGuide",
    title: "Font ",
    contents: <FontGuide />,
  },
  {
    id: 3,
    value: "button",
    title: "기본 버튼",
    contents: <ExamplesButton />,
  },
  {
    id: 4,
    value: "examples",
    title: "아이콘",
    contents: <Examples />,
  },
];

export default function guidePage() {
  return (
    <>
      <div className="relative bg-white text-themeBlack">
        <div className="flex w-full h-full min-h-screen pt-headerHeightMo lg:pt-headerHeight">
          <div className="flex flex-col flex-1 w-full max-w-screen-3xl mx-auto">
            <div className="p-10">
              <h2>원그로브 Front-End Guide</h2>
            </div>
            <section className="mt-5 sm:mt-0 lg:border-t border-themeGreen20">
              <Tab tabData={tabData}></Tab>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}
