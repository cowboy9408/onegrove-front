"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import "../style.scss";
import React, { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { notFound } from "next/navigation";
import BottomList from "@/app/components/common/BottomList/bottomList";
import LineBanner from "@/app/components/common/LineBanner/page";
import useSWR from "swr";
import _axios from "@/app/lib/axios";

const fetcher = (url) => _axios.get(url).then((res) => res.data?.data || []);

export default function NeighborhoodDetail() {
  const { id } = useParams();
  const dict = useTranslations();
  const currentLocale = useLocale();
  const [currentData, setCurrentData] = useState(null);
  const [eventBottomList, setEventBottomList] = useState([]);
  const { data: eventRandomList } = useSWR(
    `/api/v1/event-promotion/random?lang=${currentLocale}&rand=3`,
    fetcher,
  );

  const data = {};

  useEffect(() => {
    if (eventRandomList) {
      console.log(eventRandomList?.data, eventRandomList);
      setEventBottomList(eventRandomList);
    }
  }, [eventRandomList]);

  useEffect(() => {
    if (id) {
      setCurrentData(data[id]);
    } else {
      setCurrentData(null);
    }
  }, [id]);

  if (currentData === undefined) {
    console.log("currentData is null", currentData);
    notFound();
  }

  if (!currentData) {
    console.log("currentData is null", currentData);
    return <div></div>;
  }

  return (
    <div>
      <div className="detail-wrap">
        <div className="w-full mx-auto px-5 max-w-[1280px] box-border ">
          <h1 className="text-f28 font-bold text-center xl:text-f44">
            {currentData?.title}
          </h1>
          <p>{currentData.desc}</p>
        </div>

        <div className="relative w-full h-full min-h-[160px] aspect-[360/160] xl:aspect-[1920/420] mt-[40px] overflow-hidden xl:max-h-[420px] xl:mt-[120px] ">
          <Image
            src={currentData?.img.src}
            alt={currentData?.img.alt}
            width={1080}
            height={678}
            className="absolute hidden object-cover w-full -translate-x-1/2 -translate-y-1/2 xl:block top-1/2 left-1/2"
          />
          {currentData?.img?.caption && (
            <p className="text-themeGray66 text-f12 xl:text-f16 font-normal mt-[12px] xl:mt-5 leading-[150%] opacity-80">
              {currentData?.img?.caption}
            </p>
          )}
        </div>
        <p>{currentData?.text}</p>
      </div>
      <BottomList
        data={eventBottomList}
        title={dict(`bottomList.listData.listTitle`)}
        subtitle={dict(`bottomList.listData.listSubTitle`)}
      />
      <div className="mt-[80px] xl:mt-[150px]">
        <LineBanner data={data.lineBanner} />
      </div>
    </div>
  );
}
