"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import "../policy.scss";
import React from "react";
import LineBanner from "@/app/components/common/LineBanner/page";
import useSWR from "swr";
import _axios from "@/app/lib/axios";

const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);

export default function Sitemap() {
  const currentLocale = useLocale();
  const dict = useTranslations();

  // 공통 하단 배너
  const { data: banner } = useSWR(
    currentLocale ? `/api/v1/banner/detail/bn0101?lang=${currentLocale}` : null,
    fetcherOnly,
  );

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
        // {
        //   name: "Neighborhood",
        //   link: "/whatson/neighborhood",
        // },
        {
          name: "Press & Media",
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
          link: `/lifestyle?lang=${currentLocale}&category=br0101`,
        },
        {
          name: "Eat & Drink",
          link: `/lifestyle?lang=${currentLocale}&category=br0102`,
        },
        {
          name: "Wellness",
          link: `/lifestyle?lang=${currentLocale}&category=br0103`,
        },
        {
          name: "Culture",
          link: `/lifestyle?lang=${currentLocale}&category=br0104`,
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
              name: dict("header.menu.resister"),
              link: "/work/guestservices",
            },
            {
              name: dict("header.menu.cabinet"),
              link: "/work/meetingroom",
            },
            {
              name: dict("header.menu.sleepingroom"),
              link: "/work/relaxroom",
            },
            {
              name: dict("header.menu.vipresister"),
              link: "/work/executiveroom",
            },
            // {
            //   name: "FAQ",
            //   link: "/work",
            // },
          ],
        },
        // {
        //   name: "Leasing",
        //   link: `/work/leasing`,
        // },
      ],
    },
    {
      title: "About",
      list: [
        {
          name: "Getting Here",
          link: `/about`,
        },
        // {
        //   name: "Contact Us",
        //   link: `/about/Contact Us`,
        // },
        // {
        //   name: "FAQ",
        //   link: `/about/faq`,
        // },
      ],
    },
  ];

  return (
    <>
      <div className="content-wrap">
        <div className="w-full mx-auto">
          <h3 className="text-f24 xl:text-f32 leading-[120%] font-chap font-normal text-center text-themeBlack tracking-chap64">
            {dict("util.siteMap.title")}
          </h3>
          <p className="text-themeBlack font-medium text-center text-f14 xl:text-f18">
            {dict("util.siteMap.desc")}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[32px_12px] lg:grid-cols-4 lg:mt-[52px] mt-10 py-5 lg:py-6 lg:px-5 lg:gap-10 border-t border-b border-themeWhite ">
          {pathList.map((item, index) => (
            <div className="min-h-[209px] h-full overflow-hidden" key={index}>
              <h3 className="text-f18 lg:text-f20 font-semibold text-themeBlack break-words">
                {item?.title}
              </h3>
              <ul className="flex flex-col lg:gap-5 gap-4 mt-4 lg:p-6 py-5 px-4 bg-[#E6E2E140] box-border h-full ">
                {item?.list?.map((dep, i) => (
                  <li key={i}>
                    {dep?.subList ? (
                      <div className="flex-col lg:gap-4">
                        <p className="lg:text-f16 font-medium text-themeblack break-words ">
                          {dep.name}
                        </p>
                        <ul className="lg:pl-2.5 pl-1">
                          {dep?.subList?.map((sub, j) => (
                            <li key={sub + j} className="mt-3 lg:mt-4">
                              <Link
                                href={sub?.link}
                                className="lg:text-f14 text-f12"
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : (
                      <Link
                        href={dep?.link}
                        className="text-f14 lg:text-f16 font-medium text-themeblack"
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
      <div className="mt-[80px] lg:mt-[150px]">
        <LineBanner data={banner} />
      </div>
    </>
  );
}
