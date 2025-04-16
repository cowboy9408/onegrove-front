"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import "../../style.scss";
import React, { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import Editor from "@/app/components/lifestyle/detail/editor/editor";

const data = {
  magoc: {
    subTitle: "원그로브 인사이드",
    title: "서울에서 가장 젊고 활력 넘치는 땅, 마곡",
    date: "2025. 04. 21",
    svgColor: "#A09673",
    kvImg: {
      pc: {
        src: "/images/whatson/detail/magoc/pc.png",
        alt: "pc",
      },
      mo: { src: "/images/whatson/detail/magoc/mo.png", alt: "mo" },
      imgDesc:
        "원그로브는 유일함을 의미하는 ‘ONE’과 숲을 뜻하는 ‘GROVE’가 더해져 도심 한가운데 자리 잡은 ‘유일한 숲’을 의미해요.",
    },

    editor: `
<h3 class="">도시에서 만나는 유일한 숲</h3>
<br/><br/>
<p>
  서울의 서남부, 마곡에 위치한 원그로브(One Grove)는 국내 최대 규모의 오피스와 리테일, 풍부한 녹지를 아우르는 복합공간이에요. 연면적 약 9만 5천 평 규모의 업무시설, 약 4만 5천 평 규모의 판매시설로 구성되며 서울에서 세 번째로 큰 규모로 마곡의 랜드마크로 꼽히고 있어요.
<br/><br/>
  물론 규모가 큰 게 전부는 아니에요. 원그로브는 프라임 오피스뿐 아니라 입주사 전용 라운지, 회의실, 휴게실 등 비즈니스를 지원하는 프리미엄 어메니티, 숲과 정원, 쇼핑몰이 결합된 복합 공간으로 기존 업무 공간의 개념을 새롭게 정의하고 있어요.
  <br/><br/>
</p>

`,
    img: "/images/whatson/detail/01/img.png",
  },
};

export default function TestDetail() {
  const { id } = useParams();
  const [currentData, setCurrentData] = useState(null);

  useEffect(() => {
    if (id && data[id]) {
      setCurrentData(data[id]);
    } else {
      setCurrentData(null);
    }
  }, [id]);

  return (
    <div>
      <div className="whatson-detail detail-wrap"></div>
    </div>
  );
}
