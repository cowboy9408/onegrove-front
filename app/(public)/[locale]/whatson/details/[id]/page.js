"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import { Swiper, SwiperSlide } from "swiper/react";
import { Grid, Navigation, Scrollbar, Autoplay } from "swiper/modules";
import SwiperCore from "swiper";
import Editor from "@/app/components/lifestyle/detail/editor/editor";
import BottomList from "@/app/components/common/BottomList/bottomList";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";
import "swiper/css/pagination";
import "../../style.scss";
import { useTranslations } from "next-intl";

const listData = {
  title: "Where everyday moments become stories",
  list: [
    {
      id: 1,
      flag: "Stories of One Grove",
      src: "/images/whatson/detail/magoc/list-img02.png",
      alt: "what's on inside",
      title: "교보문고가 6년 만에 새 서점을 엽니다",
      date: "2025. 04. 21",
      url: "/whatson/details/1",
    },
    {
      id: 2,
      flag: "Stories of One Grove",
      src: "/images/whatson/detail/magoc/list-img01.png",
      alt: "what's on inside",
      title: "서울에서 가장 젊고 활력 넘치는 땅, 마곡",
      date: "2025. 04. 21",
      url: "/whatson/details/2",
    },

    {
      id: 3,
      flag: "Stories of One Grove",
      src: "/images/whatson/detail/magoc/list-img03.png",
      alt: "what's on inside",
      title: "당신의 가능성이 자라나는 숲, 원그로브",
      date: "2025. 04. 21",
      url: "/whatson/details/3",
    },
  ],
};

const nameMap = { 1: "kyobo", 2: "magoc", 3: "onegrove" };

export default function TestDetail() {
  SwiperCore.use([Navigation, Scrollbar, Autoplay]);
  const { id } = useParams();
  const [currentData, setCurrentData] = useState(null);

  const [name, setName] = useState(nameMap[id], "kyobo");
  const [isMobile, setIsMobile] = useState(false);
  const dict = useTranslations();
  const imgtop = isMobile
    ? `/images/whatson/detail/${currentData?.name}/mo-pattern-1.svg`
    : `/images/whatson/detail/${currentData?.name}/pattern-1.svg`;
  const imgBottom = isMobile
    ? `url(/images/whatson/detail/${currentData?.name}/mo-pattern-bottom-1.svg)`
    : `url(/images/whatson/detail/${currentData?.name}/pattern-bottom-1.svg)`;

  const data = {
    1: {
      name: "kyobo",
      tag: "원그로브 인사이드",
      title: "교보문고가 6년 만에 새 서점을 엽니다",
      date: "2025. 04. 21",
      image1: {
        img: {
          src: "/images/whatson/detail/kyobo/img_kyobo1.png",
          caption:
            "사람과 책이 만드는 특별한 숲, 교보문고가 원그로브에 옵니다. (이미지 제공: 교보문고)",
          width: "1200",
          height: "753",
        },
      },
      image2: {
        img: {
          src: "/images/whatson/detail/kyobo/img_kyobo2.png",
          caption: "2025년 4월 25일, 오픈 준비 중인 교보문고 원그로브점.",
          width: "1080",
          height: "540",
        },
      },
      image3: [
        {
          src: "/images/whatson/detail/kyobo/img_kyobo21.png",
          caption: "BOOKSCAPE: 책과 사람이 만드는 풍경 (이미지 제공: 교보문고)",
          width: "1080",
          height: "540",
        },
        {
          src: "/images/whatson/detail/kyobo/img_kyobo22.png",
          caption:
            "원그로브, 사람과 책이 만드는 특별한 숲 (이미지 제공: 교보문고)",
          width: "1080",
          height: "540",
        },
      ],
      image4: {
        img: {
          src: "/images/whatson/detail/kyobo/img_bottom.png",
          width: "1080",
          height: "540",
        },
      },
      slideData: [
        {
          src: "/images/whatson/detail/kyobo/img_slide1_1.png",
          alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
          caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        },
        {
          src: "/images/whatson/detail/kyobo/img_slide1_2.png",
          alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
          caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        },
        {
          src: "/images/whatson/detail/kyobo/img_slide1_3.png",
          alt: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
          caption: "서서히 푸르른 숲으로 자라나는 마곡 원그로브 풍경",
        },
      ],
      editor: (
        <>
          <h3>“사람은 책을 만들고, 책은 사람을 만든다”</h3>
          <br />
          <br />
          <p>
            컬러TV가 처음 등장하고, 세계 최초 우주 왕복선 콜럼비아호가 발사되는
            등 사회 경제적으로 급성장하던 1980년대 초반, 교보문고는 ‘사람은 책을
            만들고 책은 사람을 만든다’는 신용호 창립자의 철학을 바탕으로
            광화문에 단일층 최대 규모로 첫 서점을 열었습니다.
          </p>
          <br />
          <br />
          <p>교보문고의 창립 이념은 크게 3가지입니다.</p>
          <br />
          <br />
          <p>
            1. 국민교육 진흥의 실천적 구현
            <br />
            2. 독서인구 저변 확대를 통한 국민정신문화 향상
            <br />
            3. 사회교육적 기능을 살린 문화공간 창출
          </p>
          <br />
          <p>
            단어 하나하나가 묵직하게 들릴 수 있지만, 1981년 광화문점을 개점한
            이래 40여 년 동안 교보문고가 걸어온 발자취를 보면 이를 잘 구현하는
            걸로 보입니다. 책 읽는 행위 자체를 새로운 트렌드로 해석한
            ‘텍스트힙’이 요즘 화두가 되는가 하면, 교보문고에서 전개하는 캠페인을
            중심으로 책의 사회적 가치가 재조명되고 있기도 하니까요.
          </p>
        </>
      ),
      editor02: (
        <>
          <h3>
            창가 너머 정원이 보이는 서점,
            <br />
            교보문고가 원그로브에 새로 문을 엽니다
          </h3>
          <br />
          <p>
            교보문고 오프라인 매장의 목표는 ‘오고 싶고 머무르고 싶은
            서점’인데요. 광화문점이나 강남점을 보면, 점차 점포 내 통로를 넓히고
            전면 진열을 늘리면서 방문객이 보다 쉽게 책을 접할 수 있도록 하는 걸
            볼 수 있습니다.
            <br /> <br />
            그런 교보문고가 6년 만에 새로운 곳에 서점을 엽니다. 바로 원그로브에
            말이죠.
            <br /> <br />
            교보문고 원그로브점은 어떤 모습일까요? 한 가지 힌트를 드리자면,
            정원으로 둘러싸인 지하 1층에 위치해 있다는 사실입니다. 또한 교보문고
            광화문점에 있는 대형 글판을 원그로브점에서도 볼 수 있다고 해요.
            이번에는 70미터의 새로운 글판으로 된 FLOW TEXT를 선보인다고 하네요.
            어린이가 좋아하는 복층 공간으로 구성되어 가족이 함께 편안한 독서를
            즐길 수 있는 올망졸망 키즈존, 책은 물론이고 만화와 음반, 피규어
            캐릭터 등 나만의 취향을 위한 특화 공간 PLAY AGIT도 준비되어
            있습니다.
            <br /> <br />
            교보문고 원그로브점은 오는 4월 25일 오픈합니다. <br /> <br /> 창가
            너머 정원이 보이는 서점, 교보문고 원그로브점으로 초대합니다.
            이곳에서 사람과 책이 만드는 새로운 풍경을 만들어갈 당신을
            기다립니다.
          </p>
        </>
      ),
      editor03: (
        <>
          <h3 className="text-[#A09673]">
            사람과 책이 만드는
            <br />
            새로운 풍경을 만들어갈 당신을 기다립니다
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
          desc: <>{dict(`whatsOnSubMain.details.inside.${id}.banner`)}</>,
          url: "/about",
          button: "Plan Your Visit ",
        },
      },
      list: [
        {
          id: 2,
          flag: "Stories of One Grove",
          src: "/images/whatson/detail/magoc/list-img01.png",
          alt: "what's on inside",
          title: "서울에서 가장 젊고 활력 넘치는 땅, 마곡",
          date: "2025. 04. 21",
          url: "/whatson/details/2",
        },
        {
          id: 3,
          flag: "Stories of One Grove",
          src: "/images/whatson/detail/magoc/list-img03.png",
          alt: "what's on inside",
          title: "당신의 가능성이 자라나는 숲, 원그로브",
          date: "2025. 04. 21",
          url: "/whatson/details/3",
        },
      ],
    },
    2: {
      name: "{dict(`whatsOnSubMain.details.inside.${id}.name`)}",
      tag: <>{dict(`whatsOnSubMain.details.inside.${id}.tag`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.${id}.title`)}</>,
      date: <>{dict(`whatsOnSubMain.details.inside.${id}.date`)}</>,
      logoImage: "/images/whatson/detail/magoc/pattern-1.svg",
      logoImageBottom: "/images/whatson/detail/magoc/pattern-bottom-1.svg",
      moLogoImage: "/images/whatson/detail/magoc/mo-pattern-1.svg",
      moLogoImageBottom: "/images/whatson/detail/magoc/mo-pattern-bottom-1.svg",
      image1: {
        img: {
          src: "/images/whatson/detail/magoc/img1.png",
          caption: (
            <>{dict(`whatsOnSubMain.details.inside.${id}.img1Caption`)}</>
          ),
          width: "1720",
          height: "1080",
        },
      },
      editor: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.${id}.editor01.p`)}</p>
        </>
      ),
      slide: {
        caption: (
          <>
            {dict(
              `whatsOnSubMain.details.inside.${id}.slideData.slide1Caption`,
            )}
          </>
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
          caption: (
            <>{dict(`whatsOnSubMain.details.inside.${id}.img2Caption`)}</>
          ),
          width: "1080",
          height: "540",
        },
      },
      editor02: (
        <>
          <p>
            <>{dict(`whatsOnSubMain.details.inside.${id}.editor02.p`)}</>
          </p>
        </>
      ),
      editor03: (
        <>
          <h4>
            <>{dict(`whatsOnSubMain.details.inside.${id}.editor03.h4`)}</>
          </h4>

          <p>{dict(`whatsOnSubMain.details.inside.${id}.editor03.p`)}</p>
        </>
      ),
      image3: {
        img: {
          src: "/images/whatson/detail/magoc/img3.png",
          caption: (
            <>{dict(`whatsOnSubMain.details.inside.${id}.img3Caption`)}</>
          ),
          width: "1720",
          height: "1080",
        },
      },
      editor04: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.${id}.editor04.p`)}</p>
          <br />
          <br />
          <h3 className="text-[#A09673] text-center">
            <>{dict(`whatsOnSubMain.details.inside.${id}.editor04.h3`)}</>
          </h3>
          <br />
          <br />
        </>
      ),
      image4: {
        img: {
          src: "/images/whatson/detail/magoc/img4.png",
          caption: "",
          width: "1080",
          height: "540",
        },
      },
      brandBanner: {
        banner: {
          img: "/images/whatson/detail/magoc/pc_banner.png",
          moImg: "/images/whatson/detail/magoc/mo_banner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.${id}.banner`)}</>,
          url: "/about", // todo 랜딩 페이지 확인
          button: "Plan Your Visit ",
        },
      },
      list: [
        {
          id: 1,
          flag: "Stories of One Grove",
          src: "/images/whatson/detail/magoc/list-img02.png",
          alt: "what's on inside",
          title: <>{dict(`whatsOnSubMain.details.inside.${id}.list.01`)}</>,
          date: "2025. 04. 21",
          url: "/whatson/details/1",
        },
        {
          id: 3,
          flag: "Stories of One Grove",
          src: "/images/whatson/detail/magoc/list-img03.png",
          alt: "what's on inside",
          title: <>{dict(`whatsOnSubMain.details.inside.${id}.list.02`)}</>,
          date: "2025. 04. 21",
          url: "/whatson/details/3",
        },
      ],
    },
    3: {
      name: <>{dict(`whatsOnSubMain.details.inside.${id}.name`)}</>,
      tag: <>{dict(`whatsOnSubMain.details.inside.${id}.tag`)}</>,
      title: <>{dict(`whatsOnSubMain.details.inside.${id}.title`)}</>,
      date: <>{dict(`whatsOnSubMain.details.inside.${id}.date`)}</>,
      logoImage: "/images/whatson/detail/onegrove/pattern-1.svg",
      logoImageBottom: "/images/whatson/detail/onegrove/pattern-bottom-1.svg",
      moLogoImage: "/images/whatson/detail/onegrove/mo-pattern-1.svg",
      moLogoImageBottom:
        "/images/whatson/detail/onegrove/mo-pattern-bottom-1.svg",
      image1: {
        img: {
          src: "/images/whatson/detail/onegrove/img1.png",
          caption: (
            <>{dict(`whatsOnSubMain.details.inside.${id}.img1Caption`)}</>
          ),
          width: "1200",
          height: "753",
        },
      },
      editor: (
        <>
          <h4>{dict(`whatsOnSubMain.details.inside.${id}.editor01.h4`)}</h4>
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.${id}.editor01.p`)}</p>
        </>
      ),

      image2: [
        {
          src: "/images/whatson/detail/onegrove/img2.png",
          caption: (
            <>{dict(`whatsOnSubMain.details.inside.${id}.img2Caption`)}</>
          ),
          width: "1080",
          height: "540",
        },
        {
          src: "/images/whatson/detail/onegrove/img2-2.png",
          caption: (
            <>{dict(`whatsOnSubMain.details.inside.${id}.img2_2Caption`)}</>
          ),
          width: "1080",
          height: "540",
        },
      ],

      editor02: (
        <>
          <p>
            <>{dict(`whatsOnSubMain.details.inside.${id}.editor02.p`)}</>
          </p>
          <br />
          <br />
          <h3 className="text-center text-[#A09673] whitespace-pre-line">
            <>{dict(`whatsOnSubMain.details.inside.${id}.editor02.h3`)}</>
          </h3>
        </>
      ),
      slide: {
        caption: (
          <>
            {dict(
              `whatsOnSubMain.details.inside.${id}.slideData.slide1Caption`,
            )}
          </>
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
          <h4>{dict(`whatsOnSubMain.details.inside.${id}.editor03.h4`)}</h4>
          <br />
          <br />
          <p>{dict(`whatsOnSubMain.details.inside.${id}.editor03.p`)}</p>
        </>
      ),
      image3: {
        img: {
          src: "/images/whatson/detail/onegrove/img3.png",
          caption: (
            <>{dict(`whatsOnSubMain.details.inside.${id}.img3Caption`)}</>
          ),
          width: "1200",
          height: "758",
        },
      },
      editor04: (
        <>
          <p>{dict(`whatsOnSubMain.details.inside.${id}.editor04.p`)}</p>
          <br />
          <br />
          <h3 className="text-[#A09673] text-center whitespace-pre-line">
            {dict(`whatsOnSubMain.details.inside.${id}.editor04.h3`)}
          </h3>
        </>
      ),
      image4: {
        img: {
          src: "/images/whatson/detail/onegrove/img4.png",
          caption: (
            <>{dict(`whatsOnSubMain.details.inside.${id}.img4Caption`)}</>
          ),
          width: "1080",
          height: "540",
        },
      },
      brandBanner: {
        banner: {
          color: "white",
          // 추후 이미지 수정
          img: "/images/whatson/detail/onegrove/pc_banner.png",
          moImg: "/images/whatson/detail/onegrove/mo_banner.png",
          title: "Enhancing Your Work and Life in One Grove",
          desc: <>{dict(`whatsOnSubMain.details.inside.${id}.banner`)}</>,
          url: "/about", // todo 랜딩 페이지 확인
          button: "Plan Your Visit ",
        },
      },
      list: [
        {
          id: 1,
          flag: "Stories of One Grove",
          src: "/images/whatson/detail/magoc/list-img02.png",
          alt: "what's on inside",
          title: <>{dict(`whatsOnSubMain.details.inside.${id}.list.01`)}</>,
          date: "2025. 04. 21",
          url: "/whatson/details/1",
        },
        {
          id: 2,
          flag: "Stories of One Grove",
          src: "/images/whatson/detail/magoc/list-img01.png",
          alt: "what's on inside",
          title: <>{dict(`whatsOnSubMain.details.inside.${id}.list.02`)}</>,
          date: "2025. 04. 21",
          url: "/whatson/details/2",
        },
      ],
    },
  };

  useEffect(() => {
    if (id && data[id]) {
      setCurrentData(data[id]);
      setName(nameMap[id] || "kyobo");
    } else {
      setCurrentData(null);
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

  if (!currentData) {
    return <></>;
  }

  return (
    <div className="  overflow-hidden mt-[50px] xl:mt-[220px] ">
      <div className="whatson-inside-detail whatson-detail detail-wrap xl:pb-[80px] box-border">
        <div className="h-full relative xl:w-full xl:max-w-[940px] xl:mx-auto">
          <div className=" w-full box-border">
            <h3 className="text-themeGrey text-body5 font-medium xl:text-body3">
              {currentData?.tag}
            </h3>
            <h1 className="mt-[4px] text-[32px] font-bold text-black break-words break-keep xl:text-h3">
              {currentData?.title}
            </h1>
            <p className="mt-1 text-[12px] text-themeGray66 font-normal xl:mt-[4px] xl:text-body5 opacity-80">
              {currentData?.date}
            </p>
          </div>
        </div>
        {/*로고 100% 이미지 상단*/}
        <div
          className={`mt-[40px] w-[calc(100% + 40px)] -mx-5 box-border bg-center bg-no-repeat bg-size-[100%_auto] xl:mt-[60px] xl:w-full xl:bg-size-[100%_123px] xl:mx-auto `}
          style={{
            backgroundImage: `url(${isMobile ? currentData?.moLogoImage : currentData?.logoImage})`,
            backgroundSize: isMobile ? "100% 61px" : "100% 86px",
          }}
        >
          <div className="block mx-auto max-w-[1920px] w-full h-[61px] xl:w-auto xl:h-[86px] overflow-hidden ">
            <Image
              src={isMobile ? currentData?.moLogoImage : currentData?.logoImage}
              alt={"img"}
              width={isMobile ? 360 : 1920}
              height={isMobile ? 61 : 86}
              className="block mx-auto max-w-[1920px] w-full h-[61px] xl:w-full xl:h-[86px]"
            />
          </div>
        </div>

        {/* 이미지 1개인 경우 캡션 공통*/}
        <div className="w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-5 xl:px-10 box-border xl:mt-[90px]">
          <Image
            src={currentData?.image1?.img?.src}
            alt={"img"}
            width={currentData?.image1?.img?.width}
            height={currentData?.image1?.img?.height}
            className="w-fill h-auto block"
          />
          <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-5 leading-[150%]">
            {currentData?.image1?.img?.caption}
          </p>
        </div>
        {/* 텍스트 영역 */}
        <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
          <div className="w-fit mx-auto xl:max-w-[900px]">
            <Editor data={currentData?.editor} />
          </div>
        </div>
        {id === "1" && (
          <>
            <div className="w-fit max-w-[1280px] mt-[60px] box-border xl:px-10 xl:mt-[80px] xl:mx-auto">
              <Image
                src={currentData?.image2?.img?.src}
                alt={"img"}
                width={currentData?.image2?.img?.width}
                height={currentData?.image2?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image2?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image2?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="flex flex-row gap-[12px] w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-10 box-border xl:mt-[80px]">
              {currentData?.image3.map((image, index) => (
                <div key={index}>
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.image3?.img?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px] text-center">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] box-border xl:px-10 xl:mt-[80px] xl:mx-auto">
              <Image
                src={currentData?.image4?.img?.src}
                alt={"img"}
                width={currentData?.image4?.img?.width}
                height={currentData?.image4?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image4?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image4?.img?.caption}
                </p>
              )}
            </div>
          </>
        )}
        {id === "2" && ( // magoc인 경우 이쪽에 위치함
          <>
            <div className="w-full mt-[60px] xl:max-w-[1280px] xl:mt-[80px] xl:mx-auto">
              {/* 슬라이드 영역 */}
              <Swiper
                loop={true} // 슬라이드 루프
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
                  <SwiperSlide key={index} className="!w-[280px] xl:!w-[836px]">
                    <div className="overflow-hidden">
                      <Image
                        src={sl?.src}
                        width={836}
                        height={418}
                        className="w-[280px] xl:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                        alt={sl?.alt || "img"}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                {currentData?.slide?.caption}
              </p>
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] px-5 box-border xl:px-10 xl:mt-[80px] xl:mx-auto">
              <Image
                src={currentData?.image2?.img?.src}
                alt={"img"}
                width={currentData?.image2?.img?.width}
                height={currentData?.image2?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image2?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image2?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-10 box-border xl:mt-[80px]">
              <Image
                src={currentData?.image3?.img?.src}
                alt={"img"}
                width={currentData?.image3?.img?.width}
                height={currentData?.image3?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image3?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image3?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border  xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
            <div className="w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-10 box-border xl:mt-[80px]">
              <Image
                src={currentData?.image4?.img?.src}
                alt={"img"}
                width={currentData?.image4?.img?.width}
                height={currentData?.image4?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image4?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image4?.img?.caption}
                </p>
              )}
            </div>
          </>
        )}
        {id === "3" && (
          ///* 이미지 2개인 경우 캡션 */
          <>
            <div className="flex flex-row gap-[12px] w-fit max-w-[1280px] mt-[60px] mx-auto xl:px-10 box-border xl:mt-[80px]">
              {currentData?.image2.map((image, index) => (
                <div key={index}>
                  <Image
                    src={image?.src}
                    alt={"img"}
                    width={image?.width}
                    height={image?.width}
                    className="w-fill h-auto block"
                  />
                  <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                    {image?.caption}
                  </p>
                </div>
              ))}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor02} />
              </div>
            </div>
            <div className="w-full mt-[60px] xl:max-w-[1280px] xl:mt-[80px] xl:mx-auto">
              {/* 슬라이드 영역 */}
              <Swiper
                loop={true} // 슬라이드 루프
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
                  <SwiperSlide key={index} className="!w-[280px] xl:!w-[836px]">
                    <div className="overflow-hidden">
                      <Image
                        src={sl?.src}
                        width={836}
                        height={418}
                        className="w-[280px] xl:w-full h-auto cursor-pointer scale-100 hover:scale-[115%] transition-all duration-500 ease-out"
                        alt={sl?.alt || "img"}
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                {currentData?.slide?.caption}
              </p>
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor03} />
              </div>
            </div>
            <div className="w-full mt-[60px]  max-w-[1280px] mx-auto xl:px-10 box-border xl:mt-[80px] xl:w-fit">
              <Image
                src={currentData?.image3?.img?.src}
                alt={"img"}
                width={currentData?.image3?.img?.width}
                height={currentData?.image3?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image3?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image3?.img?.caption}
                </p>
              )}
            </div>
            <div className="w-full mx-auto mt-[60px] box-border xl:max-w-[1280px] xl:px-10 xl:mt-[80px]">
              <div className="w-fit mx-auto xl:max-w-[900px]">
                <Editor data={currentData?.editor04} />
              </div>
            </div>
            <div className="w-full  mt-[60px] max-w-[1280px] mx-auto xl:px-10 box-border xl:mt-[80px] xl:w-fit">
              <Image
                src={currentData?.image4?.img?.src}
                alt={"img"}
                width={currentData?.image4?.img?.width}
                height={currentData?.image4?.img?.height}
                className="w-fill h-auto block mx-auto"
              />
              {currentData?.image4?.img?.caption && (
                <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">
                  {currentData?.image4?.img?.caption}
                </p>
              )}
            </div>
          </>
        )}

        <div
          className={`mt-[60px] w-[calc(100% + 40px)] -mx-5 xl:mt-[80px] box-border bg-center bg-no-repeat bg-size-[100%_auto] xl:bg-size-[100%_123px] xl:mx-auto`}
          style={{
            backgroundImage: `url(${isMobile ? currentData?.moLogoImage : currentData?.logoImage})`,
            backgroundSize: isMobile ? "100% 61px" : "100% 86px",
          }}
        >
          <div className="block mx-auto max-w-[1920px] w-full h-[61px] xl:w-auto xl:h-[86px] overflow-hidden ">
            <Image
              src={isMobile ? currentData?.moLogoImage : currentData?.logoImage}
              alt={"img"}
              width={isMobile ? 360 : 1920}
              height={isMobile ? 61 : 86}
              className="block mx-auto max-w-[1920px] w-full h-[61px] xl:w-full xl:h-[86px]"
            />
          </div>
        </div>

        {/* 이미지 2개인 경우 캡션 */}
        {/*<div className="flex flex-row gap-[12px] w-fit max-w-[1280px] px-10 box-border">*/}
        {/*  <div>*/}
        {/*    <Image*/}
        {/*      src={currentData?.image2?.img?.src}*/}
        {/*      alt={"img"}*/}
        {/*      width={currentData?.image2?.img?.width}*/}
        {/*      height={currentData?.image2?.img?.width}*/}
        {/*      className="w-fill h-auto block"*/}
        {/*    />*/}
        {/*    <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">*/}
        {/*      {currentData?.image2?.img?.caption}*/}
        {/*    </p>*/}
        {/*  </div>*/}
        {/*  <div>*/}
        {/*    <Image*/}
        {/*      src={currentData?.image2?.src2}*/}
        {/*      alt={"img"}*/}
        {/*      width={1720}*/}
        {/*      height={1080}*/}
        {/*      className="w-fill h-auto block"*/}
        {/*    />*/}
        {/*    <p className="text-themeGray66 text-[12px] xl:text-[16px] font-normal mt-[12px] xl:mt-[20px] leading-[150%] opacity-80">*/}
        {/*      {currentData?.image2?.caption2}*/}
        {/*    </p>*/}
        {/*  </div>*/}
        {/*</div>*/}
        {/*로고 이미지 하단*/}
      </div>

      <div className="mt-[100px] xl:mt-[120px] mx-auto xl:max-w-[1280px] xl:px-10 box-border">
        <BottomList data={currentData?.list} title={listData?.title} />
      </div>
      {currentData?.brandBanner?.banner && (
        <div className="relative flex items-center justify-center mt-[100px] flex-col w-full h-auto px-5 py-[40px] box-border xl:h-[300px] xl:mt-[140px] xl:gap-[40px] overflow-hidden">
          <div className="flex flex-col xl:left-[100px] xl:bottom-[80px] z-10">
            <p
              className={`font-chap text-body5 font-normal text-center xl:text-[28px] ${currentData?.brandBanner?.banner?.color === "white" ? "text-themeBlack" : "text-white"}`}
            >
              {currentData?.brandBanner?.banner.title}
            </p>
            <p
              className={`whitespace-pre-line  text-[0.75rem] xl:mt-[4px] xl:text-[18px] xl:font-medium xl:line-clamp-[1.65] font-normal  text-center ${currentData?.brandBanner?.banner?.color === "white" ? "text-themeBlack" : "text-white"}`}
            >
              {currentData?.brandBanner.banner.desc}
            </p>
          </div>
          <Link
            href={currentData?.brandBanner.banner.url}
            className={`mt-4 button-basic  z-10 xl:mt-0 ${currentData?.brandBanner?.banner?.color === "white" ? "bg-themeBlack " : "bg-themeLGrey"}`}
          >
            <p className="txt leading-[18px]">
              {currentData?.brandBanner.banner.button}
            </p>
          </Link>
          <div className="w-full h-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src={currentData?.brandBanner?.banner?.img}
              alt={"img"}
              width={1920}
              height={300}
              className="w-full h-full object-cover hidden xl:block"
            />{" "}
            <Image
              src={currentData?.brandBanner?.banner?.moImg}
              alt={"img"}
              width={360}
              height={172}
              className="w-full h-full object-cover block xl:hidden"
            />
          </div>
        </div>
      )}
    </div>
  );
}
