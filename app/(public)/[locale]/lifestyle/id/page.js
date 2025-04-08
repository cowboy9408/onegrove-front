"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import testImg from "@images/lifestyle/list-img-01.png";
import imgSm from "@images/lifestyle/detail/img2.png";
import imgLg from "@images/lifestyle/detail/img6.png";
import insta from "@images/icon/ic-40-sns-instagram.svg";
import facebook from "@images/icon/ic-40-sns-facebook.svg";
import snsx from "@images/icon/ic-40-sns-x.svg";
import youtube from "@images/icon/ic-40-sns-youtube.svg";
import "../style.scss";
import React from "react";
import Link from "next/link";
export default function Detail() {
  const { id } = useParams();

  return (
    <div>
      <div className="detail-wrap">
        <div className="w-full mx-auto px-5 lg:max-w-[1780px] box-border ">
          <h1 className="text-[32px] font-bold text-center lg:text-h2 ">
            UNIQLO
          </h1>
          <div className="mt-1.5 text-[12px] text-center lg:text-body2 lg:mt-[20px]">
            <p className="font-bold">“This is LifeWear”</p>
            라이프웨어는 모두의 삶을 더욱 풍요롭게 만들기 위해 탄생한 옷입니다.
            <br /> 시대와 유행을 초월하는 실용적이고 품질 높은 옷으로 일상의
            모든 순간을 위한 최적의 스타일을 제안합니다.
          </div>
        </div>

        <div className="relative w-full h-full max-h-[160px] mt-[60px] overflow-hidden lg:max-h-[600px] lg:mt-[150px] ">
          <Image
            src={testImg}
            alt={"testImg"}
            width={1920}
            height={600}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="editor">
          <p>LifeWear는 다른 말로 하면 궁극의 일상복이라 할 수 있습니다.</p>
          <br />
          <p>
            우리가 살아가는 시간 대부분이 ‘일상’이기 때문에 우리가 매일 입는
            옷은 편안하고 기능적이어야 합니다. 동시에 옷은 일상의 즐거움이 될 수
            있어야 합니다.
          </p>
          <p>
            이는 통기성이나 가벼움을 의미할 수도 있고 모던한 핏이나 실루엣을
            의미 할 수도 있습니다.
          </p>
          <p>
            편안하고 좋은 옷을 만들려면 이처럼 다양한 요소를 고려해야 합니다.
          </p>
          <p>
            유니클로의 목표는 작은 부분 까지 세심하게 고려한 베이직한 아이템으로
            입는 사람의 기분까지 좋아지게 하는 것입니다.
          </p>
          <br />
          <p>
            심플함, 퀄리티, 내구성을 바탕으로 실용적인 미의식과 사려 깊은
            디테일을 갖추며 당신의 생활에 맞춰
          </p>
          <p>
            더 가볍고, 편안하고, 더 나은 디자인으로 끊임없이 진화하는 옷입니다.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-5 w-full mt-10 mx-auto px-5 box-border lg:mt-[100px] lg:max-w-[1320px] lg:grid-cols-4  lg:gap-6">
          <Image src={imgSm} alt={"imgSm"} width={302} height={302} />
          <Image src={imgSm} alt={"imgSm"} width={302} height={302} />
          <Image src={imgSm} alt={"imgSm"} width={302} height={302} />
          <Image src={imgSm} alt={"imgSm"} width={302} height={302} />
          <Image
            src={imgLg}
            alt={"imgLG"}
            width={954}
            height={459}
            className="col-span-2 lg:col-span-3"
          />
          <div className="time-table">
            <ul>
              <li>
                <span>MON</span> <span>10:30 ~ 21:00</span>
              </li>
              <li>
                <span>TUE</span> <span>10:00 ~ 21:00</span>
              </li>
              <li>
                <span>WED</span> <span>10:00 ~ 21:00</span>
              </li>
              <li>
                <span>THU</span> <span>10:00 ~ 21:00</span>
              </li>
              <li>
                <span>FRI</span> <span>10:00 ~ 21:00</span>
              </li>
              <li>
                <span>SAT</span> <span>10:00 ~ 21:00</span>
              </li>
              <li>
                <span>SUN</span> <span>10:00 ~ 21:00</span>
              </li>
            </ul>
          </div>
        </div>
        <div className=" mt-[60px] px-5 box-border text-center lg:mt-[160px]">
          <a href={"tel:02-1234-5678"}>
            <span className="text-body text-themeGray66 ">02) 1234-5678</span>
          </a>

          <address className="mt-2 text-body text-themeGray66 not-italic lg:mt-3  ">
            원그로브몰 1층 104~107호
          </address>
          <Link
            href={"https://www.uniqlo.com/kr/ko/"}
            target="_blank"
            className="block mt-4 lg:mt-8"
          >
            <span className="text-body text-themeGray66 ">
              https://www.uniqlo.com/kr/ko/
            </span>
          </Link>
          <div className="flex mt-4 justify-center items-center gap-5 lg:mt-5 lg:gap-5 ">
            <Link href={"https://www.uniqlo.com/kr/ko/"} target={"_blank"}>
              <span className="block w-6 h-6 lg:w-10 lg:h-10">
                <Image src={insta} alt={"insta"} />
              </span>
            </Link>
            <Link href={"https://www.uniqlo.com/kr/ko/"} target={"_blank"}>
              <span className="block w-6 h-6 lg:w-10 lg:h-10">
                <Image src={facebook} alt={"insta"} />
              </span>
            </Link>
            <Link href={"https://www.uniqlo.com/kr/ko/"} target={"_blank"}>
              <span className="block w-6 h-6 lg:w-10 lg:h-10">
                <Image src={youtube} alt={"insta"} />
              </span>
            </Link>
            <Link href={"https://www.uniqlo.com/kr/ko/"} target={"_blank"}>
              <span className="block w-6 h-6 lg:w-10 lg:h-10">
                <Image src={snsx} alt={"insta"} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
