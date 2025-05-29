import dynamic from "next/dynamic";
import PageList from "@/app/guide/components/pageList";
import Guide from "@/app/guide/components/guide";
import FontGuide from "@/app/guide/components/FontGuide";
import ExamplesButton from "@/app/guide/components/ExamplesButton";
import ExamplesBanner from "@/app/guide/components/ExamplesBanner";
import ListGuide from "@/app/guide/components/ListGuide";
// import Tab from "@/app/guide/components/Tab/Tab";
const Tab = dynamic(() => import("@/app/guide/components/Tab/Tab"), {
  ssr: false,
});
import "./guide.scss";
const tabData = [
  {
    id: 0,
    value: "list",
    title: "Path",
    contents: <PageList />,
  },
  {
    id: 1,
    value: "fontGuide",
    title: "Font ",
    contents: <FontGuide />,
  },
  {
    id: 2,
    value: "button",
    title: "button / icon",
    contents: <ExamplesButton />,
  },
  {
    id: 3,
    value: "guide",
    title: "Detail Guide",
    contents: <Guide />,
  },
  {
    id: 4,
    value: "banner",
    title: "Banner",
    contents: <ExamplesBanner />,
  },
  {
    id: 5,
    value: "listGuide",
    title: "List",
    contents: <ListGuide />,
  },
];

export default function guidePage() {
  return (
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
  );
}
