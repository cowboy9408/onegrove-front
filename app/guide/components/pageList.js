import { Link } from "@/i18n/routing"

const pathList = [
  {
    title: "Main",
    url: "/",
    etc: "-",
    id: "pc_ma_00",
    bg: true,
    label: "",
  },
  {
    title: "What's On",
    url: "/",
    etc: "-",
    id: "",
    bg: true,
    label: "",
  },
  {
    title: "Event & Promotion",
    url: "/",
    etc: "-",
    id: "pc_ev_01_00",
    label: "",
  },
  {
    title: "Stories of One Grove",
    url: "/",
    etc: "-",
    id: "pc_st_02_00",
    label: "",
  },
  {
    title: "Neighborhood",
    url: "/",
    etc: "-",
    id: "pc_ne_03_00",
    label: "",
  },
  {
    title: "Press & Media",
    url: "/",
    etc: "-",
    id: "pc_pm_04_00",
    label: "",
  },
  {
    title: "Lifestyle",
    url: "/ko/lifestyle/",
    etc: "-",
    id: "pc_br_01_00",
    bg: true,
    label: "진행",
  },

  {
    title: "Work",
    url: "/",
    etc: "-",
    id: "",
    bg: true,
    label: "",
  },
  {
    title: "Life in One Grove",
    url: "/",
    etc: "-",
    id: "pc_li_01_00",
    label: "",
  },
  {
    title: "Guest Services/회원가입 및 로그인",
    url: "/",
    etc: "-",
    id: "pc_gu_02_00_00",
    label: "",
  },
  {
    title: "Guest Services /방문객 등록",
    url: "/",
    etc: "-",
    id: "pc_gu_02_01_00",
    label: "",
  },
  {
    title: "Guest Services/어메니티 회의실 예약",
    url: "/",
    etc: "-",
    id: "pc_gu_02_02_00",
    label: "",
  },
  {
    title: "Guest Services/FAQ",
    url: "/",
    etc: "-",
    id: "pc_gu_02_03_00",
    label: "",
  },
  {
    title: "Leasing",
    url: "/",
    etc: "-",
    id: "pc_le_02_04",
    label: "",
  },
  {
    title: "About",
    url: "/",
    etc: "-",
    id: "",
    bg: true,
    label: "",
  },
  {
    title: "Building of One Grove",
    url: "/",
    etc: "-",
    id: "pc_bu_01_00",
    label: "",
  },
  {
    title: "FAQ",
    url: "/",
    etc: "-",
    id: "pc_fa_02_00",
    label: "",
  },
  {
    title: "Getting Here",
    url: "/",
    etc: "-",
    id: "pc_ge_03_00",
    label: "",
  },
  {
    title: "Contact Us",
    url: "/",
    etc: "-",
    id: "pc_co_04_00",
    label: "",
  },
];

export default function PageList() {
  return (
    <div className="flex flex-col md:flex-row md:overflow-hidden bg-white">
      <div className="w-full overflow-x-auto">
        <table className="w-full table-fixed text-nowrap table-guide">
          <caption>원그로브 화면 목록</caption>
          <thead>
            <tr className={`border-t border-themeGrey text-center`}>
              <th
                scope="col"
                className="py-[15px] px-[10px] border-r border-themeGrey bg-themeGrayF2 text-[16px] font-bold"
              >
                page name
              </th>
              <th
                scope="col"
                className="py-[16px] px-[10px]  border-r border-themeGrey bg-themeGrayF2 text-[16px] font-bold"
              >
                page url
              </th>

              <th
                scope="col"
                className="py-[16px] px-[10px] bg-themeGrayF2 text-[16px] font-bold border-r border-themeGrey "
              >
                진행 여부
              </th>
              <th
                scope="col"
                className="py-[16px] px-[10px] bg-themeGrayF2 text-[16px] font-bold"
              >
                etc
              </th>
            </tr>
          </thead>
          <tbody>
            {pathList.map((item, idx) => (
              <tr
                className={`border-y border-themeGrey ${item.bg && "bg-opacity-20 bg-themeGrey text-bold "}`}
                key={idx}
              >
                <td
                  className={`py-[10px]  ${item.bg ? "px-[20px] font-bold" : "px-[40px]"}  border-r border-themeGrey text-[14px] whitespace-break-spaces `}
                >
                  {item.title}
                </td>
                <td className="py-[10px] px-[20px] border-r border-themeGrey text-[14px]">
                  <Link
                    href={item.url}
                    className=" hover:text-themeGreen whitespace-break-spaces break-all underline underline-offset-3 "
                    target="_blank"
                  >
                    {item.id}
                  </Link>
                </td>

                <td className="py-[10px] px-[20px] text-[14px] whitespace-break-spaces border-r border-themeGrey">
                  {item.label !== "" ? (
                    <span className="extag">{item.label}</span>
                  ) : (
                    "-"
                  )}
                </td>
                <td className="py-[10px] px-[20px] text-[14px] whitespace-break-spaces ">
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
