"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import Editor from "@/app/components/lifestyle/detail/editor/editor";
import GridList from "@/app/components/lifestyle/detail/GridList/gridList";
import BrandInfo from "@/app/components/lifestyle/detail/BrandInfo/brandInfo";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import { useLocale, useTranslations } from "next-intl";
import {notFound} from 'next/navigation';


export default function Detail() {
  const { id } = useParams();
  const [currentData, setCurrentData] = useState(null);
  const dict = useTranslations();
  const currentLocale = useLocale();
  const data = {
    1: {
      title: dict("lifeStyle.lifeStyleDetail.list.1.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/01/pc_img.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/01/mo-img.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.1.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.1.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/01/thumb-img1.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/01/thumb-img2.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/01/thumb-img3.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/01/thumb-img4.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/01/thumb-img5.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0070",
        address: dict("lifeStyle.lifeStyleDetail.list.1.address"),
        web: "https://dlifestyle.co.kr/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/dlifestyle_kitchen/",
          },
          { name: "facebook", link: "https://www.facebook.com/dkitchenseoul/" },
        ],
      },
    },
    2: {
      title: dict("lifeStyle.lifeStyleDetail.list.2.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/02/pc_img.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/02/mo-img.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.2.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.2.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/02/thumb-img1.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/02/thumb-img2.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/02/thumb-img3.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/02/thumb-img4.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/02/thumb-img5.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "070-7459-7517",
        address: dict("lifeStyle.lifeStyleDetail.list.2.address"),
        web: "https://www.burgerking.co.kr",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/burgerkingkorea",
          },
          {
            name: "facebook",
            link: "https://www.facebook.com/burgerkingkorea",
          },
          {
            name: "x",
            link: "https://x.com/BurgerKing_KOR",
          },
          {
            name: "youtube",
            link: "https://www.youtube.com/@burgerking_korea",
          },
        ],
      },
    },
    3: {
      title: dict("lifeStyle.lifeStyleDetail.list.3.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/03/pc_img.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/03/mo-img.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.3.subTitle"),
      editor: dict("lifeStyle.lifeStyleDetail.list.3.editor"),
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/03/thumb-img1.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/03/thumb-img2.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/03/thumb-img3.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/03/thumb-img4.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/03/thumb-img5.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-3661-1997",
        address: dict("lifeStyle.lifeStyleDetail.list.3.address"),
        web: "https://www.ivips.co.kr/intro/250320/intro.asp",
        sns: [
          { name: "instagram", link: "https://www.instagram.com/vips_kr/" },
          {
            name: "facebook",
            link: "https://www.facebook.com/ivips/?locale=ko_KR",
          },
          {
            name: "x",
            link: "https://x.com/vipsvips",
          },
        ],
      },
    },
    4: {
      title: dict("lifeStyle.lifeStyleDetail.list.4.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/04/pc_img.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/04/mo-img.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.4.subTitle"),
      editor: dict("lifeStyle.lifeStyleDetail.list.4.editor"),
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/04/thumb-img1.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/04/thumb-img2.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/04/thumb-img3.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/04/thumb-img4.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/04/thumb-img5.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-3661-1997",
        address: dict("lifeStyle.lifeStyleDetail.list.4.address"),
        web: "https://www.oliveyoung.co.kr/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/oliveyoung_official/",
          },
          {
            name: "facebook",
            link: "https://www.facebook.com/OLIVEYOUNG",
          },
          {
            name: "youtube",
            link: "https://www.youtube.com/user/cjoliveyoung",
          },
        ],
      },
    },
    5: {
      title: dict("lifeStyle.lifeStyleDetail.list.5.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/05/pc_img.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/05/mo-img.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.5.subTitle"),
      editor: dict("lifeStyle.lifeStyleDetail.list.5.editor"),
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/05/thumb-img1.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/05/thumb-img2.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/05/thumb-img3.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/05/thumb-img4.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/05/thumb-img5.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-2226-0970",
        address: dict("lifeStyle.lifeStyleDetail.list.5.address"),
        web: " https://www.worldplaytime.com/KO/index.php",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/playtime_j_official/",
          },
          {
            name: "youtube",
            link: "https://www.youtube.com/channel/UCgG5m3mTQBwUje8dKTJdLLg",
          },
        ],
      },
    },
    6: {
      title: dict("lifeStyle.lifeStyleDetail.list.6.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/06/pc_img.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/06/mo-img.png", alt: "mo" },
      },

      subTitle: dict("lifeStyle.lifeStyleDetail.list.6.subTitle"),
      editor: dict("lifeStyle.lifeStyleDetail.list.6.editor"),
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/06/thumb-img1.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/06/thumb-img2.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/06/thumb-img3.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/06/thumb-img4.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/06/thumb-img5.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "1599-0505",
        address: dict("lifeStyle.lifeStyleDetail.list.6.address"),
        web: "https://www.tim-hortons.co.kr/WEB0100",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/timhortons.kr/",
          },
          {
            name: "youtube",
            link: "https://www.youtube.com/@TimHortonsKorea",
          },
        ],
      },
    },
    7: {
      title: dict("lifeStyle.lifeStyleDetail.list.7.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/07/pc_img.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/07/mo-img.png", alt: "mo" },
      },

      subTitle: dict("lifeStyle.lifeStyleDetail.list.7.subTitle"),
      editor: dict("lifeStyle.lifeStyleDetail.list.7.editor"),
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/07/thumb-img1.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/07/thumb-img2.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/07/thumb-img3.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/07/thumb-img4.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/07/thumb-img5.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-3409-2987",
        address: dict("lifeStyle.lifeStyleDetail.list.7.address"),
        web: "",
        sns: [],
      },
    },
    8: {
      title: dict("lifeStyle.lifeStyleDetail.list.8.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/08/pc_img.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/08/mo-img.png", alt: "mo" },
      },

      subTitle: dict("lifeStyle.lifeStyleDetail.list.8.subTitle"),
      editor: dict("lifeStyle.lifeStyleDetail.list.8.editor"),
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/08/thumb-img1.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/08/thumb-img2.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/08/thumb-img3.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/08/thumb-img4.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/08/thumb-img5.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "1544-1900",
        address: dict("lifeStyle.lifeStyleDetail.list.8.address"),
        web: "https://store.kyobobook.co.kr/store-info/003",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/kyobobook_official/",
          },
          {
            name: "facebook",
            link: "https://www.facebook.com/kyobobookonline?orderClick=rwk",
          },
          {
            name: "youtube",
            link: "https://www.youtube.com/c/kbooknews",
          },
        ],
      },
    },

    9: {
      // 솔숲약국
      title: dict("lifeStyle.lifeStyleDetail.list.9.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/09/pc-img-01.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/09/mo-img-test.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.9.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.9.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/09/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/09/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/09/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/09/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/09/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "09:30", end: "20:00" },
          { day: "tue", start: "09:30", end: "20:00" },
          { day: "wed", start: "09:30", end: "20:00" },
          { day: "thu", start: "09:30", end: "20:00" },
          { day: "fri", start: "09:30", end: "20:00" },
          { day: "sat", start: "09:00", end: "15:00" },
          { day: "sun", start: "09:30", end: "14:00" },
        ],
      },

      brandInfo: {
        call: "02-6341-3650",
        address: dict("lifeStyle.lifeStyleDetail.list.9.address"),
        web: "",
        sns: [],
      },
    },
    10: {
      title: dict("lifeStyle.lifeStyleDetail.list.10.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/10/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/10/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.10.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.10.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/10/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/10/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/10/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/10/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/10/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:00", end: "21:00" },
          { day: "tue", start: "10:00", end: "21:00" },
          { day: "wed", start: "10:00", end: "21:00" },
          { day: "thu", start: "10:00", end: "21:00" },
          { day: "fri", start: "10:00", end: "18:00" },
          { day: "sat", start: "10:00", end: "16:00" },
          { day: "sun", closed: "true" },
          { breakTime: "13:30 ~ 14:30" },
        ],
      },

      brandInfo: {
        call: "02-6952-2879",
        address: dict("lifeStyle.lifeStyleDetail.list.10.address"),
        web: "http://weshedental.com/",
        sns: [
          { name: "instagram", link: "https://www.instagram.com/weshedental" },
          { name: "blog", link: "https://blog.naver.com/weshedental" },
        ],
      },
    },
    11: {
      title: dict("lifeStyle.lifeStyleDetail.list.11.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/11/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/11/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.11.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.11.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/11/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/11/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/11/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/11/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/11/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0070",
        address: dict("lifeStyle.lifeStyleDetail.list.11.address"),
        web: "https://younghwaroun.com",
        sns: [{ name: "blog", link: "https://blog.naver.com/younghwaroun" }],
      },
    },
    12: {
      title: dict("lifeStyle.lifeStyleDetail.list.12.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/12/jelly-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/12/jelly-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.12.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.12.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/12/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/12/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/12/jelly-03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/12/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/12/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0070",
        address: dict("lifeStyle.lifeStyleDetail.list.12.address"),
        web: "https://www.weenybeeny.com/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/weenybeeny_shop/",
          },
        ],
      },
    },
    13: {
      title: dict("lifeStyle.lifeStyleDetail.list.13.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/13/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/13/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.13.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.13.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/13/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/13/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/13/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/13/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/13/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0070",
        address: dict("lifeStyle.lifeStyleDetail.list.13.address"),
        web: "",
        sns: [],
      },
    },
    14: {
      title: dict("lifeStyle.lifeStyleDetail.list.14.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/14/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/14/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.14.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.14.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/14/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/14/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/14/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/14/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/14/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:00", end: "20:00" },
          { day: "tue", start: "10:00", end: "20:00" },
          { day: "wed", start: "10:00", end: "20:00" },
          { day: "thu", start: "10:00", end: "20:00" },
          { day: "fri", start: "10:00", end: "20:00" },
          { day: "sat", start: "10:00", end: "16:00" },
          { day: "sun", closed: "true" },
          { breakTime: "13:00 ~ 14:00" },
        ],
      },

      brandInfo: {
        call: "",
        address: dict("lifeStyle.lifeStyleDetail.list.14.address"),
        web: "https://www.highlineskin.com",
        sns: [],
      },
    },
    15: {
      title: dict("lifeStyle.lifeStyleDetail.list.15.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/15/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/15/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.15.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.15.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/15/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/15/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/15/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/15/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/15/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "07:00", end: "22:00" },
          { day: "tue", start: "07:00", end: "22:00" },
          { day: "wed", start: "07:00", end: "22:00" },
          { day: "thu", start: "07:00", end: "22:00" },
          { day: "fri", start: "07:00", end: "22:00" },
          { day: "sat", start: "07:00", end: "22:00" },
          { day: "sun", start: "07:00", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "",
        address: dict("lifeStyle.lifeStyleDetail.list.15.address"),
        web: "http://www.africaeye.co.kr/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/africa_eyewear_official/",
          },
        ],
      },
    },
    16: {
      title: dict("lifeStyle.lifeStyleDetail.list.16.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/16/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/16/img_mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.16.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.16.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/16/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/16/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/16/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/16/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/16/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "070-8843-2000",
        address: dict("lifeStyle.lifeStyleDetail.list.16.address"),
        web: "https://www.loungex.co.kr/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/loungexcafe/",
          },
        ],
      },
    },
    17: {
      title: dict("lifeStyle.lifeStyleDetail.list.17.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/17/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/17/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.17.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.17.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/17/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/17/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/17/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/17/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/17/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0051",
        address: dict("lifeStyle.lifeStyleDetail.list.17.address"),
        web: "",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/waffleshop_official/",
          },
        ],
      },
    },
    18: {
      title: dict("lifeStyle.lifeStyleDetail.list.18.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/18/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/18/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.18.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.18.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/18/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/18/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/18/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/18/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/18/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6734-3303",
        address: dict("lifeStyle.lifeStyleDetail.list.18.address"),
        web: "http://www.idhair.com/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/id_onegrove/",
          },
        ],
      },
    },
    19: {
      title: dict("lifeStyle.lifeStyleDetail.list.19.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/19/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/19/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.19.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.19.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/19/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/19/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/19/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/19/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/19/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0084",
        address: dict("lifeStyle.lifeStyleDetail.list.19.address"),
        web: "https://www.mylittletiger.co.kr/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/mylittletiger_store/",
          },
        ],
      },
    },
    20: {
      title: dict("lifeStyle.lifeStyleDetail.list.20.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/20/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/20/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.20.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.20.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/20/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/20/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/20/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/20/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/20/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "",
        address: dict("lifeStyle.lifeStyleDetail.list.20.address"),
        web: "https://www.lavigne.shop/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/lavigne_onegrove/",
          },
        ],
      },
    },
    21: {
      title: dict("lifeStyle.lifeStyleDetail.list.21.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/21/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/21/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.21.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.21.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/21/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/21/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/21/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/21/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/21/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "010-8070-6413",
        address: dict("lifeStyle.lifeStyleDetail.list.21.address"),
        web: "",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/vinssion_bar/",
          },
        ],
      },
    },
    22: {
      title: dict("lifeStyle.lifeStyleDetail.list.22.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/22/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/22/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.22.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.22.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/22/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/22/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/22/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/22/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/22/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "",
        address: dict("lifeStyle.lifeStyleDetail.list.22.address"),
        web: "https://www.momoyubu.com/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/momoyubu/",
          },
        ],
      },
    },
    23: {
      title: dict("lifeStyle.lifeStyleDetail.list.23.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/23/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/23/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.23.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.23.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/23/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/23/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/23/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/23/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/23/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0052",
        address: dict("lifeStyle.lifeStyleDetail.list.23.address"),
        web: "",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/brooklyntheburgerjoint_ad",
          },
          {
            name: "youtube",
            link: "https://www.youtube.com/@BROOKLYNTHEBURGERJOINT",
          },
        ],
      },
    },
    24: {
      title: dict("lifeStyle.lifeStyleDetail.list.24.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/24/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/24/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.24.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.24.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/24/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/24/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/24/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/24/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/24/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "",
        address: dict("lifeStyle.lifeStyleDetail.list.24.address"),
        web: "https://cueren.com/index.html",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/cueren_official/",
          },
        ],
      },
    },
    25: {
      title: dict("lifeStyle.lifeStyleDetail.list.25.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/25/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/25/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.25.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.25.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/25/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/25/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/25/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/25/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/25/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0061",
        address: dict("lifeStyle.lifeStyleDetail.list.25.address"),
        web: "https://naver.me/FPnKRaWA",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/joonganghaejang_official",
          },
        ],
      },
    },
    26: {
      title: dict("lifeStyle.lifeStyleDetail.list.26.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/26/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/26/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.26.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.26.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/26/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/26/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/26/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/26/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/26/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0085",
        address: dict("lifeStyle.lifeStyleDetail.list.26.address"),
        web: "https://topten10.goodwearmall.com/display/category/main?dspCtgryNo=SSMA43",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/topten10KIDS_OFFICIAL/",
          },
        ],
      },
    },
    27: {
      title: dict("lifeStyle.lifeStyleDetail.list.27.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/27/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/27/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.27.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.27.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/27/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/27/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/27/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/27/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/27/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:00", end: "20:00" },
          { day: "tue", start: "10:00", end: "20:00" },
          { day: "wed", start: "10:00", end: "20:00" },
          { day: "thu", start: "10:00", end: "20:00" },
          { day: "fri", start: "10:00", end: "20:00" },
          { day: "sat", start: "10:00", end: "15:00" },
          { day: "sun", start: "10:00", end: "14:00" },
          { breakTime: " 13:30 ~ 14:30" },
        ],
      },
    },
    28: {
      title: dict("lifeStyle.lifeStyleDetail.list.28.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/28/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/28/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.28.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.28.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/28/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/28/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/28/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/28/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/28/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0033",
        address: dict("lifeStyle.lifeStyleDetail.list.28.address"),
        web: "https://mujikorea.co.kr/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/mujikr/",
          },
          {
            name: "facebook",
            link: "https://www.facebook.com/mujikorea",
          },
          {
            name: "youtube",
            link: "https://www.youtube.com/@mujikorea_",
          },
        ],
      },
    },
    29: {
      title: dict("lifeStyle.lifeStyleDetail.list.29.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/29/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/29/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.29.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.29.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/29/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/29/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/29/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/29/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/29/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-6106-0033",
        address: dict("lifeStyle.lifeStyleDetail.list.29.address"),
        web: "https://mujikorea.co.kr/",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/mujikr/",
          },
          {
            name: "facebook",
            link: "https://www.facebook.com/mujikorea",
          },
          {
            name: "youtube",
            link: "https://www.youtube.com/@mujikorea_",
          },
        ],
      },
    },
    30: {
      title: dict("lifeStyle.lifeStyleDetail.list.30.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/30/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/30/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.30.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.30.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/30/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/30/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/30/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/30/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/30/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "",
        address: dict("lifeStyle.lifeStyleDetail.list.30.address"),
        web: "https://map.naver.com/p/search/을지깐깐/place/1713855997",
        sns: [
          {
            name: "instagram",
            link: "https://www.instagram.com/eulji_canhcanh/",
          },
        ],
      },
    },
    31: {
      title: dict("lifeStyle.lifeStyleDetail.list.31.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/31/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/31/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.31.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.31.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/31/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/31/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/31/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/31/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/31/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "02-2665-9111",
        address: dict("lifeStyle.lifeStyleDetail.list.31.address"),
        web: "www.jlorthopedics.com",
        sns: [
          {
            name: "blog",
            link: "https://blog.naver.com/muscle118072",
          },
        ],
      },
    },
    32: {
      title: dict("lifeStyle.lifeStyleDetail.list.32.title"),
      kvImg: {
        pc: { src: "/images/lifestyle/detail/32/img-pc.png", alt: "pc" },
        mo: { src: "/images/lifestyle/detail/32/img-mo.png", alt: "mo" },
      },
      subTitle: dict("lifeStyle.lifeStyleDetail.list.32.subTitle"),
      editor: <>{dict("lifeStyle.lifeStyleDetail.list.32.editor")}</>,
      gridList: {
        smImg: [
          { src: "/images/lifestyle/detail/32/img01.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/32/img02.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/32/img03.png", alt: "imgSm" },
          { src: "/images/lifestyle/detail/32/img04.png", alt: "imgSm" },
        ],
        lgImg: {
          src: "/images/lifestyle/detail/32/img05.png",
          alt: "imgLg",
        },
        timeTable: [
          { day: "mon", start: "10:30", end: "22:00" },
          { day: "tue", start: "10:30", end: "22:00" },
          { day: "wed", start: "10:30", end: "22:00" },
          { day: "thu", start: "10:30", end: "22:00" },
          { day: "fri", start: "10:30", end: "22:00" },
          { day: "sat", start: "10:30", end: "22:00" },
          { day: "sun", start: "10:30", end: "22:00" },
        ],
      },

      brandInfo: {
        call: "",
        address: dict("lifeStyle.lifeStyleDetail.list.32.address"),
        web: "",
        sns: [],
      },
    },

    lineBanner: {
      src: "/images/main/linebanner.png",
      alt: "lifestyle",
      title: dict("lifeStyle.lineBanner.title"),
      desc: dict("lifeStyle.lineBanner.desc"),
      url: "/about",
    },
    listTitle: "Walk, shop, eat and drink in One Grove",

    bottomList: {
      listTitle: <>{dict(`bottomList.listData.listTitle`)}</>,
      listSubTitle: <>{dict(`bottomList.listData.listSubTitle`)}</>,
      list: [
        {
          //디-라이프스타일
          id: 2,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list2.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.2.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.2.desc`)}</>,
          url: "/whatson/2",
        },
        {
          //교보
          id: 4,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/banner/kyobobook.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.4.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.4.desc`)}</>,
          url: "/whatson/4",
        },
        {
          // 라운지엑스
          id: 5,
          flag: <>{dict(`bottomList.listData.list.1.flag`)}</>,
          src: "/images/whatson/list5.png",
          alt: "lifestyle",
          title: <>{dict(`bottomList.listData.list.5.title`)}</>,
          desc: <>{dict(`bottomList.listData.list.5.desc`)}</>,
          url: "/whatson/5",
        },
      ],
    },
  };

  useEffect(() => {
    if (id) {
      setCurrentData(data[id]);
    } else {
      setCurrentData(null);
    }
  }, [id]);


  if ( currentData === undefined) {
    console.log("currentData is null", currentData);
    notFound();
  }

  if (!currentData || currentData === null) {
    console.log("currentData is null", currentData);
    return <div></div>;
  }


  return (
    <div>
      <div className="detail-wrap">
        <div className="w-full mx-auto px-5 xl:max-w-[1280px] box-border ">
          <h1 className="text-f28 font-bold text-center xl:text-f44">
            {currentData?.title}
          </h1>
          <div
            className="mt-[6px] xl:mt-[12px] font-bold text-f14 xl:text-f18 text-center whitespace-pre-line text-themeBlack"
            dangerouslySetInnerHTML={{ __html: currentData?.subTitle }}
          ></div>
        </div>

        <div className="relative w-full h-full min-h-[160px] aspect-[360/160] xl:aspect-[1920/420] mt-[40px] overflow-hidden xl:max-h-[420px] xl:mt-[120px] ">
          <Image
            src={currentData?.kvImg.pc.src}
            alt={currentData?.kvImg.pc.alt}
            width={1920}
            height={420}
            className="absolute hidden object-cover w-full -translate-x-1/2 -translate-y-1/2 xl:block top-1/2 left-1/2"
          />
          <Image
            src={currentData?.kvImg.mo.src}
            alt={currentData?.kvImg.mo.alt}
            width={720}
            height={320}
            className="block object-cover w-full h-full xl:hidden"
          />
        </div>
        <div className="mx-[20px] mt-[40px] xl:mt-[100px] xl:max-w-[900px] xl:mx-auto whitespace-pre-line text-left xl:text-center text-f16 xl:text-f20 text-themeBlack break-keep leading-[150%]">
          <Editor data={currentData?.editor} />
        </div>
        <GridList data={currentData?.gridList} lang={currentLocale} />
        <BrandInfo data={currentData?.brandInfo} />
      </div>
      <div className="mt-[80px] xl:mt-[150px]">
        <BottomList
          data={data.bottomList}
          title={dict(`bottomList.listData.listTitle`)}
          subtitle={dict(`bottomList.listData.listSubTitle`)}
        />
      </div>
      <div className="mt-[80px] xl:mt-[150px]">
        <LineBanner data={data.lineBanner} />
      </div>
    </div>
  );
}
