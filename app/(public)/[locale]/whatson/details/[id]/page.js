"use client";

import { useParams, usePathname } from "next/navigation";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import Editor from "@/app/components/common/editor/editor";
import BottomList from "@/app/components/common/BottomList/bottomList";
import { notFound } from "next/navigation";

import { useLocale, useTranslations } from "next-intl";
import useSWR from "swr";
import _axios from "@/app/lib/axios";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "../../style.scss";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);

export default function StoriesDetail() {
  SwiperCore.use([Navigation, Scrollbar, Autoplay]);
  const { id } = useParams();
  const [currentData, setCurrentData] = useState(null);
  const [bList, setBList] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const dict = useTranslations();
  const [isValid, setIsValid] = useState(true);
  const currentLocale = useLocale();
  const [eventBottomList, setEventBottomList] = useState([]);

  //하단 이벤트 리스트 api
  // const { data: eventRandomList } = useSWR(
  //   `/api/v1/event-promotion/random?lang=${currentLocale}&rand=3`,
  //   fetcher,
  // );

  // useEffect(() => {
  //   if (eventRandomList) {
  //     console.log(eventRandomList?.data, eventRandomList);
  //     setEventBottomList(eventRandomList);
  //   }
  // }, [eventRandomList]);

  const listData = {
    title: "Where everyday moments become stories",
    list: [
      {
        id: "details/1",
        flag: "Stories of One Grove",
        thumbImg: "/images/whatson/detail/kyobo/kyobo.png",
        alt: "what's on inside",
        title: <>{dict(`whatsOnSubMain.details.inside.1.title`)}</>,
        url: "/whatson/details/1",
      },
      {
        id: "details/2",
        flag: "Stories of One Grove",
        thumbImg: "/images/whatson/detail/magoc/magoc.png",
        alt: "what's on inside",
        title: <>{dict(`whatsOnSubMain.details.inside.2.title`)}</>,
        url: "/whatson/details/2",
      },

      {
        id: "details/3",
        flag: "Stories of One Grove",
        thumbImg: "/images/whatson/detail/magoc/list-img03.png",
        alt: "what's on inside",
        title: <>{dict(`whatsOnSubMain.details.inside.3.title`)}</>,
        url: "/whatson/details/3",
      },
      {
        id: "details/4",
        flag: "Stories of One Grove",
        thumbImg: "/images/whatson/detail/vips/thumbnail.png",
        alt: "what's on inside",
        title: <>{dict(`whatsOnSubMain.details.inside.4.title`)}</>,
        url: "/whatson/details/4",
      },
      // {
      //   id: 5,
      //   flag: "Stories of One Grove",
      //   src: "/images/whatson/detail/vips/thumbnail.png",
      //   alt: "what's on inside",
      //   title: <>{dict(`whatsOnSubMain.details.inside.5.title`)}</>,
      //   url: "/whatson/details/4",
      // },
    ],
  };

  const data = {
    1: {
      name: <>{dict(`whatsOnSubMain.details.inside.1.name`)}</>,
      tag: <>{dict(`whatsOnSubMain.details.inside.1.tag`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.1.title`)}</>,
      date: "2025. 04. 21",
      image1: {
        img: {
          src: "/images/whatson/detail/kyobo/kyobo1.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.1.img1Caption`)}</>,
          width: "1200",
          height: "753",
        },
      },
      image2: {
        img: {
          src: "/images/whatson/detail/kyobo/kyobo2.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.1.img2Caption`)}</>,
          width: "900",
          height: "540",
        },
      },
      image3: [
        {
          src: "/images/whatson/detail/kyobo/kyobo3.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.1.img3Caption`)}</>,
          width: "1080",
          height: "540",
        },
        {
          src: "/images/whatson/detail/kyobo/kyobo4.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.1.img4Caption`)}</>,
          width: "1080",
          height: "540",
        },
      ],
      bigBottomLogo: {
        src: "/images/whatson/detail/kyobo/kyobo5.png",
        width: "1080",
        height: "540",
      },
      editor: (
        <>
          <h3>
            <>{dict(`whatsOnSubMain.details.inside.1.editor01.h3`)}</>
          </h3>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p1`)}</p>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p2`)}</p>
          <br />
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor01.p3`)}
          </p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.1.editor01.p4`)}</p>
        </>
      ),
      editor02: (
        <>
          <h3 className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor02.h3`)}
          </h3>
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor02.p`)}
          </p>
        </>
      ),
      editor03: (
        <>
          <h3 className="text-[#A09673] whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.1.editor03.h3`)}
          </h3>
        </>
      ),
      logoImage: "/images/whatson/detail/kyobo/pattern-1.svg",
      logoImageBottom: "/images/whatson/detail/kyobo/pattern-bottom-1.svg",
      moLogoImage: "/images/whatson/detail/kyobo/mo-pattern-1.svg",
      moLogoImageBottom: "/images/whatson/detail/kyobo/mo-pattern-bottom-1.svg",
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.1.banner`)}</>,
          url: "/about",
          button: "Plan Your Visit ",
        },
      },
    },
    2: {
      name: "{dict(`whatsOnSubMain.details.inside.2.name`)}",
      tag: <>{dict(`whatsOnSubMain.details.inside.2.tag`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.2.title`)}</>,
      date: <>{dict(`whatsOnSubMain.details.inside.2.date`)}</>,
      logoImage: "/images/whatson/detail/magoc/pattern-1.svg",
      logoImageBottom: "/images/whatson/detail/magoc/pattern-bottom-1.svg",
      moLogoImage: "/images/whatson/detail/magoc/mo-pattern-1.svg",
      moLogoImageBottom: "/images/whatson/detail/magoc/mo-pattern-bottom-1.svg",
      image1: {
        img: {
          src: "/images/whatson/detail/magoc/img1.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.2.img1Caption`)}</>,
          width: "1720",
          height: "1080",
        },
      },
      editor: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.2.editor01.p`)}</p>
        </>
      ),
      slide: {
        caption: (
          <>{dict(`whatsOnSubMain.details.inside.2.slideData.slide1Caption`)}</>
        ),
        slideData: [
          {
            src: "/images/whatson/detail/magoc/swiper-Image1.png",
            alt: "img",
          },
          {
            src: "/images/whatson/detail/magoc/swiper-Image2.png",
            alt: "img",
          },
          {
            src: "/images/whatson/detail/magoc/swiper-Image3.png",
            alt: "img",
          },
        ],
      },
      image2: {
        img: {
          src: "/images/whatson/detail/magoc/img2.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.2.img2Caption`)}</>,
          width: "900",
          height: "540",
        },
      },
      editor02: (
        <>
          <p>
            <>{dict(`whatsOnSubMain.details.inside.2.editor02.p`)}</>
          </p>
        </>
      ),
      editor03: (
        <>
          <h3>
            <>{dict(`whatsOnSubMain.details.inside.2.editor03.h4`)}</>
          </h3>

          <p>{dict(`whatsOnSubMain.details.inside.2.editor03.p`)}</p>
        </>
      ),
      image3: {
        img: {
          src: "/images/whatson/detail/magoc/img3.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.2.img3Caption`)}</>,
          width: "1720",
          height: "1080",
        },
      },
      editor04: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.2.editor04.p`)}</p>
          <br />
          <br />
          <h4 className=" text-center">
            <>{dict(`whatsOnSubMain.details.inside.2.editor04.h3`)}</>
          </h4>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.2.editor04.p2`)}</p>
        </>
      ),
      bigBottomLogo: {
        src: "/images/whatson/detail/magoc/img4.png",
        caption: "",
        width: "1080",
        height: "540",
      },
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/magoc/pc_banner.png",
          moImg: "/images/whatson/detail/magoc/mo_banner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.2.banner`)}</>,
          url: "/about", // todo 랜딩 페이지 확인
          button: "Plan Your Visit ",
        },
      },
    },
    3: {
      name: <>{dict(`whatsOnSubMain.details.inside.3.name`)}</>,
      tag: <>{dict(`whatsOnSubMain.details.inside.3.tag`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.3.title`)}</>,
      date: <>{dict(`whatsOnSubMain.details.inside.3.date`)}</>,
      logoImage: "/images/whatson/detail/onegrove/pattern-1.svg",
      logoImageBottom: "/images/whatson/detail/onegrove/pattern-bottom-1.svg",
      moLogoImage: "/images/whatson/detail/onegrove/mo-pattern-1.svg",
      moLogoImageBottom:
        "/images/whatson/detail/onegrove/mo-pattern-bottom-1.svg",
      image1: {
        img: {
          src: "/images/whatson/detail/onegrove/img1.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.3.img1Caption`)}</>,
          width: "1200",
          height: "753",
        },
      },
      editor: (
        <>
          <h3>{dict(`whatsOnSubMain.details.inside.3.editor01.h4`)}</h3>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.3.editor01.p`)}</p>
        </>
      ),

      image2: [
        {
          src: "/images/whatson/detail/onegrove/img2.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.3.img2Caption`)}</>,
          width: "1080",
          height: "540",
        },
        {
          src: "/images/whatson/detail/onegrove/img2-2.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.3.img2_2Caption`)}</>,
          width: "1080",
          height: "540",
        },
      ],

      editor02: (
        <>
          <p>
            <>{dict(`whatsOnSubMain.details.inside.3.editor02.p`)}</>
          </p>
          <br />
          <br />
          <h4 className="text-center">
            <>{dict(`whatsOnSubMain.details.inside.3.editor02.h3`)}</>
          </h4>
        </>
      ),
      slide: {
        caption: (
          <>{dict(`whatsOnSubMain.details.inside.3.slideData.slide1Caption`)}</>
        ),
        slideData: [
          {
            src: "/images/whatson/detail/onegrove/swiper-Image1.png",
            alt: "img",
          },
          {
            src: "/images/whatson/detail/onegrove/swiper-Image2.png",
            alt: "img",
          },
          {
            src: "/images/whatson/detail/onegrove/swiper-Image3.png",
            alt: "img",
          },
        ],
      },
      editor03: (
        <>
          <h3>{dict(`whatsOnSubMain.details.inside.3.editor03.h4`)}</h3>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.3.editor03.p`)}</p>
        </>
      ),
      image3: {
        img: {
          src: "/images/whatson/detail/onegrove/img3.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.3.img3Caption`)}</>,
          width: "1200",
          height: "758",
        },
      },
      editor04: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.3.editor04.p`)}</p>
          <br />
          <br />
          <h4 className="text-center">
            {dict(`whatsOnSubMain.details.inside.3.editor04.h3`)}
          </h4>
        </>
      ),
      bigBottomLogo: {
        src: "/images/whatson/detail/onegrove/img4.png",
        caption: <>{dict(`whatsOnSubMain.details.inside.3.img4Caption`)}</>,
        width: "900",
        height: "565",
      },
      brandBanner: {
        banner: {
          color: "white",
          // 추후 이미지 수정
          img: "/images/whatson/detail/onegrove/pc_banner.png",
          moImg: "/images/whatson/detail/onegrove/mo_banner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.3.banner`)}</>,
          url: "/about", // todo 랜딩 페이지 확인
          button: "Plan Your Visit ",
        },
      },
    },
    4: {
      name: <>{dict(`whatsOnSubMain.details.inside.4.name`)}</>,
      tag: <>{dict(`whatsOnSubMain.details.inside.4.tag`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.4.title`)}</>,
      date: <>{dict(`whatsOnSubMain.details.inside.4.date`)}</>,
      logoImage: "/images/whatson/detail/vips/pattern.svg",
      logoImageBottom: "/images/whatson/detail/vips/pattern-bottom.svg",
      moLogoImage: "/images/whatson/detail/vips/mo-pattern.svg",
      moLogoImageBottom: "/images/whatson/detail/vips/mo-pattern-bottom.svg",
      image1: {
        img: {
          src: "/images/whatson/detail/vips/img01.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.4.img1Caption`)}</>,
          width: "1200",
          height: "753",
        },
      },
      editor: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.4.editor01.p`)}</p>
        </>
      ),

      image2: {
        src: "/images/whatson/detail/vips/img02.png",
        caption: <>{dict(`whatsOnSubMain.details.inside.4.img2Caption`)}</>,
        width: "1080",
        height: "540",
      },
      editor02: (
        <>
          <h3 className="whitespace-pre-line">
            <>{dict(`whatsOnSubMain.details.inside.4.editor02.h3`)}</>
          </h3>
          <br />
          <p className="whitespace-pre-line">
            <>{dict(`whatsOnSubMain.details.inside.4.editor02.p`)}</>
          </p>
        </>
      ),
      image3: {
        src: "/images/whatson/detail/vips/img03.png",
        caption: <>{dict(`whatsOnSubMain.details.inside.4.img3Caption`)}</>,
        width: "1200",
        height: "758",
      },
      editor03: (
        <>
          <h3>{dict(`whatsOnSubMain.details.inside.4.editor03.h3`)}</h3>
          <br />
          <h4>{dict(`whatsOnSubMain.details.inside.4.editor03.h4_q1`)}</h4>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.4.editor03.p_a1`)}</p>
          <br />
          <h4>{dict(`whatsOnSubMain.details.inside.4.editor03.h4_q2`)}</h4>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.4.editor03.p_a2`)}</p>
          <br />
          <h4>{dict(`whatsOnSubMain.details.inside.4.editor03.h4_q3`)}</h4>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.4.editor03.p_a3`)}</p>
          <br />
          <h4>{dict(`whatsOnSubMain.details.inside.4.editor03.h4_q4`)}</h4>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.4.editor03.p_a4`)}</p>
          <br />
        </>
      ),

      editor04: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.4.editor04.p`)}</p>
        </>
      ),

      image4: [
        {
          src: "/images/whatson/detail/vips/img04-1.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.4.img4Caption`)}</>,
          width: "1080",
          height: "540",
        },
        {
          src: "/images/whatson/detail/vips/img04-2.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.4.img5Caption`)}</>,
          width: "1080",
          height: "540",
        },
      ],
      bigBottomLogo: {
        src: "/images/whatson/detail/vips/img05.png",
        caption: "",
        width: "1080",
        height: "540",
      },

      brandBanner: {
        banner: {
          color: "",
          // 추후 이미지 수정
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.4.banner`)}</>,
          url: "/about", // todo 랜딩 페이지 확인
          button: "Plan Your Visit ",
        },
      },
    },
    5: {
      name: <>{dict(`whatsOnSubMain.details.inside.5.name`)}</>,
      tag: <>{dict(`whatsOnSubMain.details.inside.5.tag`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.5.title`)}</>,
      date: <>{dict(`whatsOnSubMain.details.inside.5.date`)}</>,
      logoImage: "/images/whatson/detail/loungex/pattern.svg",
      logoImageBottom: "/images/whatson/detail/loungex/pattern-bottom.svg",
      moLogoImage: "/images/whatson/detail/vips/mo-pattern.svg",
      moLogoImageBottom: "/images/whatson/detail/vips/mo-pattern-bottom.svg",
      image1: {
        img: {
          src: "/images/whatson/detail/loungex/img01.png",
          caption: "",
          width: "1200",
          height: "753",
        },
      },
      editor: (
        <>
          <h3>{dict(`whatsOnSubMain.details.inside.5.editor01.h3`)}</h3>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.5.editor01.p`)}</p>
        </>
      ),

      image2: {
        src: "/images/whatson/detail/loungex/img02.png",
        caption: <>{dict(`whatsOnSubMain.details.inside.5.img2Caption`)}</>,
        width: "900",
        height: "540",
      },
      editor02: (
        <>
          <h3 className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.5.editor02.h3`)}
          </h3>
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.5.editor02.p`)}
          </p>
        </>
      ),
      image3: [
        {
          src: "/images/whatson/detail/loungex/img03-1.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.5.img3Caption`)}</>,
          width: "590",
          height: "598",
        },
        {
          src: "/images/whatson/detail/loungex/img03-2.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.5.img4Caption`)}</>,
          width: "590",
          height: "598",
        },
      ],
      editor03: (
        <>
          <h3>{dict(`whatsOnSubMain.details.inside.5.editor03.h3`)}</h3>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.5.editor03.p`)}</p>
        </>
      ),

      bigBottomLogo: {
        src: "/images/whatson/detail/loungex/brandBanner.png",
        caption: "",
        width: "1080",
        height: "540",
      },

      brandBanner: {
        banner: {
          color: "",
          // 추후 이미지 수정
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.5.banner`)}</>,
          url: "/about", // todo 랜딩 페이지 확인
          button: "Plan Your Visit ",
        },
      },
    },
    6: {
      name: <>{dict(`whatsOnSubMain.details.inside.6.name`)}</>,
      tag: <>{dict(`whatsOnSubMain.details.inside.6.tag`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.6.title`)}</>,
      date: "2025. 06. 14",
      image1: {
        img: {
          src: "/images/whatson/detail/brand/brand1.png",
          width: "1200",
          height: "753",
        },
      },
      image2: [
        {
          src: "/images/whatson/detail/brand/brand2.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img2Caption`)}</>,
          width: "1080",
          height: "598",
        },
        {
          src: "/images/whatson/detail/brand/brand3.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img2_2Caption`)}</>,
          width: "1080",
          height: "598",
        },
      ],
      image3: [
        {
          src: "/images/whatson/detail/brand/brand4.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img3Caption`)}</>,
          width: "1080",
          height: "598",
        },
        {
          src: "/images/whatson/detail/brand/brand5.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img3_2Caption`)}</>,
          width: "1080",
          height: "598",
        },
      ],
      image4: {
        img: {
          src: "/images/whatson/detail/brand/brand6.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.1.img4Caption`)}</>,
          width: "900",
          height: "540",
        },
      },
      image5: [
        {
          src: "/images/whatson/detail/brand/brand7.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img5Caption`)}</>,
          width: "1080",
          height: "540",
        },
        {
          src: "/images/whatson/detail/brand/brand8.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img5_2Caption`)}</>,
          width: "1080",
          height: "540",
        },
      ],
      image6: [
        {
          src: "/images/whatson/detail/brand/brand9.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img6Caption`)}</>,
          width: "1080",
          height: "540",
        },
        {
          src: "/images/whatson/detail/brand/brand10.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img6_2Caption`)}</>,
          width: "1080",
          height: "540",
        },
      ],
      image7: [
        {
          src: "/images/whatson/detail/brand/brand11.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img7Caption`)}</>,
          width: "1080",
          height: "540",
        },
        {
          src: "/images/whatson/detail/brand/brand12.png",
          caption: <>{dict(`whatsOnSubMain.details.inside.6.img7_2Caption`)}</>,
          width: "1080",
          height: "540",
        },
      ],
      bigBottomLogo: {
        src: "/images/whatson/detail/brand/brand13.png",
        width: "900",
        height: "450",
      },
      editor: (
        <>
          <h3 className="text-left">
            <>{dict(`whatsOnSubMain.details.inside.6.editor01.h3`)}</>
          </h3>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor01.p1`)}</p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor01.p2`)}</p>
          <br />
          <p className="whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.6.editor01.p3`)}
          </p>
        </>
      ),
      editor02: (
        <>
          <h3 className="text-left">
            {dict(`whatsOnSubMain.details.inside.6.editor02.h3`)}
          </h3>
          <br />
          <p className="whitespace-pre-line !break-all">
            {dict(`whatsOnSubMain.details.inside.6.editor02.p`)}
          </p>
        </>
      ),
      editor03: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.6.editor03.p`)}</p>
        </>
      ),
      editor04: (
        <>
          <h4 className="text-left">
            <span className="bg-[#f4dfeb]">
              📍{dict(`whatsOnSubMain.details.inside.6.editor04.h4`)}
            </span>
          </h4>
          <p>
            <span className="bg-[#fbf3db]">
              {dict(`whatsOnSubMain.details.inside.6.editor04.p`)}
            </span>
          </p>
          <br />
          <h4 className="text-left">
            <span className="bg-[#f4dfeb]">
              📍{dict(`whatsOnSubMain.details.inside.6.editor04.h4_2`)}
            </span>
          </h4>
          <p>
            <span className="bg-[#fbf3db]">
              {dict(`whatsOnSubMain.details.inside.6.editor04.p2`)}
            </span>
          </p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor04.p3`)}</p>
          <br />
          <br />
          <h3 className="text-left">
            {dict(`whatsOnSubMain.details.inside.6.editor04.h3`)}
          </h3>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor04.p4`)}</p>
        </>
      ),
      editor05: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.6.editor05.p`)}</p>
          <br />
          <p className="font-bold">
            {dict(`whatsOnSubMain.details.inside.6.editor05.p1`)}
          </p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor05.p2`)}</p>
        </>
      ),
      editor06: (
        <>
          <h3 className="text-left">
            {dict(`whatsOnSubMain.details.inside.6.editor06.h3`)}
          </h3>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor06.p`)}</p>
          <ul className="list-disc">
            <li className="text-left ml-[20px]">
              📺 {dict(`whatsOnSubMain.details.inside.6.editor06.li1`)}
            </li>
            <li className="text-left ml-[20px]">
              ☕ {dict(`whatsOnSubMain.details.inside.6.editor06.li2`)}
            </li>
            <li className="text-left ml-[20px]">
              ⌚ {dict(`whatsOnSubMain.details.inside.6.editor06.li3`)}
            </li>
            <li className="text-left ml-[20px]">
              🔊 {dict(`whatsOnSubMain.details.inside.6.editor06.li4`)}
            </li>
            <li className="text-left ml-[20px]">
              📱 {dict(`whatsOnSubMain.details.inside.6.editor06.li5`)}
            </li>
            <li className="text-left ml-[20px]">
              💨 {dict(`whatsOnSubMain.details.inside.6.editor06.li6`)}
            </li>
            <li className="text-left ml-[20px]">
              ✨ {dict(`whatsOnSubMain.details.inside.6.editor06.li7`)}
            </li>
            <li className="text-left ml-[20px]">
              🔥 {dict(`whatsOnSubMain.details.inside.6.editor06.li8`)}
            </li>
            <li className="text-left ml-[20px]">
              🪵 {dict(`whatsOnSubMain.details.inside.6.editor06.li9`)}
            </li>
            <li className="text-left ml-[20px]">
              🌳 {dict(`whatsOnSubMain.details.inside.6.editor06.li10`)}
            </li>
          </ul>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor06.p1`)}</p>
          <br />
          <br />

          <h3 className="text-left">
            {dict(`whatsOnSubMain.details.inside.6.editor06.h3_2`)}
          </h3>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor06.p2`)}</p>
          <br />
          <p className="font-bold">
            🎁 {dict(`whatsOnSubMain.details.inside.6.editor06.p3`)}
          </p>
          <p>{dict(`whatsOnSubMain.details.inside.6.editor06.p4`)}</p>
          <br />
          <p className="font-bold">
            💡 {dict(`whatsOnSubMain.details.inside.6.editor06.p5`)}
          </p>
          <p>{dict(`whatsOnSubMain.details.inside.6.editor06.p6`)}</p>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor06.p7`)}</p>
        </>
      ),
      editor07: (
        <>
          <h3 className="text-left">
            {dict(`whatsOnSubMain.details.inside.6.editor07.h3`)}
          </h3>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor07.p`)}</p>
          <br />
          <ul>
            <li className="text-left">
              🎁 {dict(`whatsOnSubMain.details.inside.6.editor07.li1`)}
            </li>
            <li className="text-left">
              🎁 {dict(`whatsOnSubMain.details.inside.6.editor07.li2`)}
            </li>
            <li className="text-left">
              🎁 {dict(`whatsOnSubMain.details.inside.6.editor07.li3`)}
            </li>
            <li className="text-left">
              🎁 {dict(`whatsOnSubMain.details.inside.6.editor07.li4`)}
            </li>
            <li className="text-left">
              🎁 {dict(`whatsOnSubMain.details.inside.6.editor07.li5`)}
            </li>
            <li className="text-left">
              🎁 {dict(`whatsOnSubMain.details.inside.6.editor07.li6`)}
            </li>
            <li className="text-left">
              {dict(`whatsOnSubMain.details.inside.6.editor07.li7`)}
            </li>
          </ul>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.6.editor07.p1`)}</p>
        </>
      ),
      logoImage: "/images/whatson/detail/kyobo/pattern-1.svg",
      logoImageBottom: "/images/whatson/detail/kyobo/pattern-bottom-1.svg",
      moLogoImage: "/images/whatson/detail/kyobo/mo-pattern-1.svg",
      moLogoImageBottom: "/images/whatson/detail/kyobo/mo-pattern-bottom-1.svg",
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/kyobo/brandBanner.png",
          moImg: "/images/whatson/detail/kyobo/mobrandbanner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.6.banner`)}</>,
          url: "/about",
          button: "Plan Your Visit ",
        },
      },
    },
  };

  useEffect(() => {
    const exists = dict.has(`whatsOnSubMain.details.inside.${id}.title`);
    if (!exists) {
      setIsValid(false);
    }
    if (id && data[id]) {
      setCurrentData(data[id]);
      setBList(
        listData.list.filter((item) => item.id !== Number(id)).slice(-3, 4),
      );
    } else {
      setCurrentData(null);
      setBList([]);
    }
  }, [id]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1280px)");
    setIsMobile(mediaQuery.matches);
    const handleResize = () => {
      setIsMobile(mediaQuery.matches);
    };
    mediaQuery.addEventListener("change", handleResize);
    return () => mediaQuery.removeEventListener("change", handleResize);
  }, []);

  if (!isValid) {
    // fallback을 사용하여 notFound를 렌더링
    notFound(); // Next.js가 404 페이지로 redirect
    return null;
  }

  if (Number(id) > 6 || !Number(id)) {
    return <div />;
  }

  return (
    <div className="min-h-[100vh] overflow-hidden mt-[84px] lg:mt-[250px]">
      <div className="inside-detail whatson-detail detail-wrap box-border">
        <div className="h-full relative lg:w-full lg:max-w-[900px] lg:mx-auto">
          <div className=" w-full box-border">
            <h3 className="text-themeGray66 text-f16 font-semibold lg:text-f20">
              {currentData?.tag}
            </h3>
            <h1 className="mt-3 text-f28 font-bold text-black break-words break-keep lg:mt-1 lg:text-f40">
              {currentData?.title}
            </h1>
            <p className="mt-2 text-f14 text-themeGray66 font-normal lg:mt-1 lg:text-f16 opacity-80">
              {currentData?.date}
            </p>
          </div>
        </div>

        {/* 공통 : 로고 100% 이미지 상단*/}
        <div
          className={`w-[calc(100% + 40px)] mt-[40px]  -mx-5 box-border bg-center bg-no-repeat bg-size-[100%_auto] lg:mt-[60px] lg:bg-size-[100%_123px] xl:w-full xl:mx-auto`}
          style={{
            backgroundImage: isMobile ? `` : `url(${currentData?.logoImage})`,
            backgroundSize: isMobile ? "100% 61px" : "100% 86px",
          }}
        >
          <div className="block mx-auto max-w-[1920px] w-full h-[61px] lg:w-auto lg:h-[86px] overflow-hidden ">
            <Image
              src={isMobile ? currentData?.moLogoImage : currentData?.logoImage}
              alt={"img"}
              width={isMobile ? 360 : 1920}
              height={isMobile ? 61 : 86}
              unoptimized
              className="block mx-auto w-[1920px] h-full lg:w-full lg:h-[86px]"
            />
          </div>
        </div>

        {/* 공통 : image1 */}
        <div className="w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[120px]">
          <Image
            src={currentData?.image1?.img?.src}
            alt={"img"}
            width={currentData?.image1?.img?.width}
            height={currentData?.image1?.img?.height}
            className="w-fill h-auto block"
          />
          {/* 캡션 영역 */}
          {currentData?.image1?.img?.caption && (
            <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-5 leading-[150%] opacity-80">
              {currentData?.image1?.img?.caption}
            </p>
          )}
        </div>

        {/* 공통 : 텍스트 영역 */}
        <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
          <div className="w-fit mx-auto lg:max-w-[900px]">
            <Editor data={currentData?.editor} />
          </div>
        </div>

        {/* kyobo */}
        {id === "1" && (
          <>
            <div className="w-fit max-w-[1280px] mt-[60px] box-border lg:px-10 lg:mt-[80px] lg:mx-auto">
              <Image
                src={currentData?.image2?.img?.src}
                alt={"img"}
                width={900}
                height={currentData?.image2?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image2?.img?.caption && (
                <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image2?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image3.map((image, index) => (
                <div key={index} className="lg:flex-[0_50%]">
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px] text-center">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
          </>
        )}

        {/* magoc */}
        {id === "2" && ( // magoc인 경우 이쪽에 위치함
          <>
            <div className="w-full mt-[60px] lg:max-w-full lg:mt-[80px] lg:mx-auto lg:px-20">
              {/* 슬라이드 영역 */}
              <Swiper
                loop={false}
                spaceBetween={8}
                slidesPerView={"auto"}
                navigation={true}
                speed={600}
                breakpoints={{
                  1280: {
                    spaceBetween: 30,
                  },
                }}
              >
                {currentData?.slide?.slideData.map((sl, index) => (
                  <SwiperSlide key={index} className="!w-[280px] lg:!w-[836px]">
                    <div className="overflow-hidden">
                      <Image
                        src={sl?.src}
                        width={836}
                        height={418}
                        className="w-[280px] lg:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                        alt={sl?.alt || "img"}
                      />
                    </div>
                    <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                      {currentData?.slide?.caption}
                    </p>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            {/* magoc editor02*/}
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            {/* magoc img02*/}
            <div className="w-fit max-w-[1280px] mt-[60px] px-5 box-border lg:px-10 lg:mt-[80px] lg:mx-auto">
              <Image
                src={currentData?.image2?.img?.src}
                alt={"img"}
                width={currentData?.image2?.img?.width}
                height={currentData?.image2?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image2?.img?.caption && (
                <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image2?.img?.caption}
                </p>
              )}
            </div>
            {/* magoc editor03*/}
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            {/* magoc img03 */}
            <div className="w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              <Image
                src={currentData?.image3?.img?.src}
                alt={"img"}
                width={currentData?.image3?.img?.width}
                height={currentData?.image3?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image3?.img?.caption && (
                <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image3?.img?.caption}
                </p>
              )}
            </div>
            {/* magoc editor04 */}
            <div className="w-full mx-auto mt-[60px] box-border  max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
          </>
        )}
        {id === "3" && (
          // 원그로브
          <>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image2.map((image, index) => (
                <div key={index}>
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="w-full mt-[60px] lg:max-w-full lg:mt-[80px] lg:mx-auto lg:px-20">
              {/* 슬라이드 영역 */}
              <Swiper
                loop={false} // 슬라이드 루프
                spaceBetween={8} // 슬라이스 사이 간격
                slidesPerView={"auto"}
                navigation={true} // prev, next button
                speed={600}
                // autoplay={{
                //   delay: 2500,
                //   disableOnInteraction: true, // 사용자 상호작용시 슬라이더 일시 정지 비활성
                // }}
                breakpoints={{
                  1280: {
                    spaceBetween: 30,
                  },
                }}
              >
                {currentData?.slide?.slideData.map((sl, index) => (
                  <SwiperSlide key={index} className="!w-[280px] lg:!w-[836px]">
                    <div className="overflow-hidden">
                      <Image
                        src={sl?.src}
                        width={836}
                        height={418}
                        className="w-[280px] lg:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                        alt={sl?.alt || "img"}
                      />
                    </div>
                    <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                      {currentData?.slide?.caption}
                    </p>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-full mt-[60px]  max-w-[940px] mx-auto lg:px-5 box-border lg:mt-[80px] lg:w-fit">
              <Image
                src={currentData?.image3?.img?.src}
                alt={"img"}
                width={currentData?.image3?.img?.width}
                height={currentData?.image3?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image3?.img?.caption && (
                <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image3?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
          </>
        )}
        {id === "4" && (
          // 빕스
          <>
            <div className="w-fit max-w-[980px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[90px]">
              <Image
                src={currentData?.image2?.src}
                alt={"img"}
                width={currentData?.image2?.width}
                height={currentData?.image2?.height}
                className="w-fill h-auto block"
              />
              <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-5 leading-[150%] opacity-80">
                {currentData?.image2?.caption}
              </p>
            </div>

            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px] whitespace-pre-line">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-5 box-border lg:mt-[90px]">
              <Image
                src={currentData?.image3?.src}
                alt={"img"}
                width={currentData?.image3?.width}
                height={currentData?.image3?.height}
                className="w-fill h-auto block"
              />
              <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-5 leading-[150%] opacity-80">
                {currentData?.image3?.caption}
              </p>
            </div>

            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <Editor data={currentData?.editor03} />
            </div>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image4.map((image, index) => (
                <div key={index + image.src}>
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.height}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
          </>
        )}
        {id === "5" && (
          ///* 이미지 2개인 경우 캡션 */
          <>
            <div className="w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[90px]">
              <Image
                src={currentData?.image2?.src}
                alt={"img"}
                width={currentData?.image2?.width}
                height={currentData?.image2?.height}
                className="w-fill h-auto block"
              />
              <p className="text-themeGray66 text-f12 lg:text-f16 font-normal mt-[12px] lg:mt-5 leading-[150%] opacity-80">
                {currentData?.image2?.caption}
              </p>
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px] whitespace-pre-line">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image3.map((image, index) => (
                <div key={index + image.src}>
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.height}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 lg:text-f16 font-normal mt-[12px] lg:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
          </>
        )}
        {id === "6" && (
          <>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image2.map((image, index) => (
                <div key={index} className="lg:flex-[0_50%]">
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image3.map((image, index) => (
                <div key={index} className="lg:flex-[0_50%]">
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px] text-center">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] box-border lg:px-10 lg:mt-[80px] lg:mx-auto">
              <Image
                src={currentData?.image4?.img?.src}
                alt={"img"}
                width={900}
                height={currentData?.image4?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image4?.img?.caption && (
                <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image4?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image5.map((image, index) => (
                <div key={index} className="lg:flex-[0_50%]">
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor05} />
              </div>
            </div>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image6.map((image, index) => (
                <div key={index} className="lg:flex-[0_50%]">
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor06} />
              </div>
            </div>
            <div className="flex flex-row gap-2 w-fit max-w-[1280px] mt-[60px] mx-auto lg:px-10 box-border lg:mt-[80px]">
              {currentData?.image7.map((image, index) => (
                <div key={index} className="lg:flex-[0_50%]">
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border max-w-[1280px] lg:px-10 lg:mt-[80px]">
              <div className="w-fit mx-auto lg:max-w-[900px]">
                <Editor data={currentData?.editor07} />
              </div>
            </div>
          </>
        )}
        {/*하단 공통 bigBottomLogo*/}
        <div className="w-fit max-w-[940px] mt-[60px] mx-auto lg:px-5 box-border lg:mt-[90px]">
          <Image
            src={currentData?.bigBottomLogo?.src}
            alt={"img"}
            width={900}
            height={450}
            className="w-fill h-auto block"
          />
          {currentData?.bigBottomLogo?.caption && (
            <p className="text-themeGray66 text-f12 lg:text-f16 font-normal mt-[12px] lg:mt-5 leading-[150%] opacity-80">
              {currentData?.bigBottomLogo?.caption}
            </p>
          )}
        </div>

        {/*로고 100% 이미지 하단*/}
        <div
          className={`mt-[60px] w-[calc(100% + 40px)] -mx-5 lg:mt-[80px] box-border bg-center bg-no-repeat bg-size-[100%_auto] lg:bg-size-[100%_123px] lg:mx-auto`}
          style={{
            backgroundImage: isMobile
              ? ``
              : `url(${currentData?.logoImageBottom})`,
            backgroundSize: isMobile ? "100% 61px" : "100% 86px",
          }}
        >
          <div className="block mx-auto max-w-[1920px] w-full h-[61px] lg:w-auto lg:h-[86px] overflow-hidden ">
            <Image
              src={
                isMobile
                  ? currentData?.moLogoImageBottom
                  : currentData?.logoImageBottom
              }
              alt={"img"}
              width={isMobile ? 360 : 1920}
              height={isMobile ? 61 : 86}
              className="block mx-auto max-w-[1920px] w-full h-[61px] lg:w-full lg:h-[86px]"
            />
          </div>
        </div>
      </div>

      {/*하단 리스트 영역*/}
      <BottomList
        data={bList}
        title={dict(`whatsOnSubMain.details.insideBottomList.listTitle`)}
        subtitle={dict(`whatsOnSubMain.details.insideBottomList.listSubTitle`)}
      />
      <div className="mt-[90px] lg:mt-[70px] mx-auto max-w-[1280px] lg:px-5 box-border"></div>

      {/*브랜드 배너 영역 > lifestyle 브랜드 상세 이동*/}
      {currentData?.brandBanner?.banner && (
        <div className="relative flex items-center justify-center mt-[100px] min-h-[172px] flex-col w-full px-5 box-border lg:pt-[50px] lg:py-[60px] lg:h-[240px] lg:mt-[150px] overflow-hidden">
          <div className="flex flex-col lg:left-[100px] lg:bottom-[80px] z-10 items-">
            <p
              className={`font-chap text-f16 font-normal text-center lg:text-f28 ${currentData?.brandBanner?.banner?.color === "white" ? "text-themeBlack" : "text-white"}`}
            >
              {currentData?.brandBanner?.banner.title}
            </p>
            <p
              className={`whitespace-pre-line text-f14 lg:text-f18 lg:font-medium lg:line-clamp-[1.65] font-normal  text-center ${currentData?.brandBanner?.banner?.color === "white" ? "text-themeBlack" : "text-white"}`}
            >
              {currentData?.brandBanner.banner.desc}
            </p>
          </div>
          <Link
            href={currentData?.brandBanner.banner.url}
            className={`mt-4 button-basic z-10 lg:mt-auto ${currentData?.brandBanner?.banner?.color === "white" ? "bg-themeBlack " : "bg-themeLGrey"}`}
          >
            <p className="txt leading-[18px] !font-semibold">
              {currentData?.brandBanner.banner.button}
            </p>
          </Link>
          <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src={currentData?.brandBanner?.banner?.img}
              alt={"img"}
              width={1920}
              height={300}
              quality={80}
              className="w-full h-full object-cover hidden lg:block"
            />
            <Image
              src={currentData?.brandBanner?.banner?.moImg}
              alt={"img"}
              width={360}
              height={172}
              className="w-full h-full object-cover block lg:hidden"
            />
          </div>
        </div>
      )}
    </div>
  );
}
