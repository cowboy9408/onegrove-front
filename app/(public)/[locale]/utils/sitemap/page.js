import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import "../style.scss";
export default function Sitemap() {
  const currentLocale = useLocale();
  const dict = useTranslations();

  const pathList = [
    {
      title: "What’s On",
      list: [
        {
          name: "Event & Promotion",
          link: "/whatson",
        },
        {
          name: "Stories of One Grove",
          link: "/whatson/stories",
        },
        {
          name: "Neighborhood",
          link: "/whatson/neighborhood",
        },
        {
          name: "pressmedia",
          link: "/whatson/pressmedia",
        },
      ],
    },
    {
      title: "Lifestyle",
      list: [
        {
          name: "All",
          link: `/lifestyle?lang=${currentLocale}`,
        },
        {
          name: "Shop",
          link: `/lifestyle?lang=${currentLocale}/category=br0101`,
        },
        {
          name: "Eat & Drink",
          link: `/lifestyle?lang=${currentLocale}/category=br0102`,
        },
        {
          name: "Wellness",
          link: `/lifestyle?lang=${currentLocale}/category=br0103`,
        },
        {
          name: "Culture",
          link: `/lifestyle?lang=${currentLocale}/category=br0104`,
        },
      ],
    },
    {
      title: "Work",
      list: [
        {
          name: "Guest Services",
          link: `/work`,
          subList: [
            {
              name: "방문 등록",
              link: "/work",
            },
            {
              name: "회의실 예약",
              link: "/work",
            },
            {
              name: "수면실 예약",
              link: "/work",
            },
            {
              name: "VIP룸 예약",
              link: "/work",
            },
            {
              name: "FAQ",
              link: "/work",
            },
          ],
        },
      ],
    },
    {
      title: "Work",
      list: [
        {
          name: "Getting Here",
          link: `/about`,
        },
        {
          name: "Contact Us",
          link: `/about/Contact Us`,
        },
        {
          name: "FAQ",
          link: `/about/faq`,
        },
      ],
    },
  ];

  return (
    <div className="mx-auto px-5 w-full max-w-[1240px] lg:mt-[240px] box-border">
      <div className="grid lg:grid-cols-4">
        {pathList.map((item, index) => (
          <div className="col" key={index}>
            <h3 className="lg:text-f20 font-semibold text-themeBlack">
              {item?.title}
            </h3>
            <ul className="flex flex-col lg:gap-5 gap-[15px] lg:p-6 p-5">
              {item?.list?.map((dep, i) => (
                <li key={i}>
                  {dep?.list ? (
                    <div className="flex-col lg:gap-4">
                      <p className="lg:text-f16 font-medium text-themeblack">
                        {dep.name}
                      </p>
                      <ul>
                        {dep?.list?.map((sub, j) => (
                          <li key={sub + j} className="lg:mt-4">
                            <Link href={sub?.link}>{sub.name}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <Link
                      href={dep?.link}
                      className="lg:text-f16 font-medium text-themeblack "
                    >
                      {dep.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
