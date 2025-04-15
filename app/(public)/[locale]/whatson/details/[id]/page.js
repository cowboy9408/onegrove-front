"use client";

import { useids, useParams } from "next/navigation";
import Image from "next/image";
import "../../style.scss";
import React, { useEffect, useState } from "react";
import { Link } from "@/i18n/routing";
import Editor from "@/app/components/lifestyle/detail/editor/editor";

const data = {
  magoc: {
    title: "LUSH 마곡 원그로브점 오픈 프로모션",
    date: "2025. 05. 15 - 2025. 06. 30",
    kvImg: {
      pc: { src: "/images/whatson/detail/01/pc.png", alt: "pc" },
      mo: { src: "/images/whatson/detail/01/mo.png", alt: "mo" },
    },
    editor: `<h3 class="">마곡 원그로브점이 오픈했어요!</h3>
<strong class="">마곡 원그로브점을 방문하여 나에게 딱 맞는 제품을 구매하신 고객님께는
LUSH가 준비한 선물을 드려요!</strong>
<p>러쉬 마곡 원그로브점의 오픈 소식을 듣고 방문해 준 모든 고객님들 중
매장을 방문하여 진행 중인 프로모션에 참여하고 나의 최애 제품을 찾아 제품을 구매하신 고객님에게
선착순 100명을 대상으로 입욕제 선물을 드려요!</p>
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
