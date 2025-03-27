import Link from "next/link";

const pathList = [
  {
    title: "Main",
    url: "/",
    etc: "-",
  },
  {
    title: "What's On",
    url: "/",
    etc: "-",
  },
  {
    title: "Lifestyle",
    url: "/",
    etc: "-",
  },
  {
    title: "Work",
    url: "/",
    etc: "-",
  },
  {
    title: "About",
    url: "/",
    etc: "-",
  },
];

export default function PageList() {
  return (
    <div className="flex flex-col md:flex-row md:overflow-hidden bg-white">
      <div className="py-[40px] text-h3 sm:text-[40px] text-center">
        <h3>화면 목록</h3>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full table-fixed text-nowrap">
          <caption>원그로브 화면 목록</caption>
          <thead>
            <tr className={`border-t border-themeGrey text-center`}>
              <th
                scope="col"
                className="py-[15px] px-[10px] border-r border-themeGrey bg-themeGrayF2 text-[16px]"
              >
                page name
              </th>
              <th
                scope="col"
                className="py-[16px] px-[10px] bg-themeGrayF2 text-[16px]"
              >
                page url
              </th>
              <th
                scope="col"
                className="py-[16px] px-[10px] bg-themeGrayF2 text-[16px]"
              >
                etc
              </th>
            </tr>
          </thead>
          <tbody>
            {pathList.map((item, idx) => (
              <tr
                className={`border-y border-themeGrey ${item.bg && "bg-themeGreen10 text-bold"}`}
                key={idx}
              >
                <td className="py-[10px] px-[20px] border-r border-themeGrey text-[14px] whitespace-break-spaces">
                  {item.title}
                </td>
                <td className="py-[10px] px-[20px] border-r border-themeGrey text-[14px]">
                  <Link
                    href={item.url}
                    className="text-themeBlack hover:text-themeGreen whitespace-break-spaces break-all underline underline-offset-3"
                    target="_blank"
                  >
                    {item.url}
                  </Link>
                </td>
                <td className="py-[10px] px-[20px] text-[14px] whitespace-break-spaces">
                  {item.etc}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
