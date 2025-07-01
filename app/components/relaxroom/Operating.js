"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Operating() {
  return (
    <div className="px-[14px] pb-[20px]">
      <ol>
        <li>1. 위치 및 운영 시간
          <ul className="p-2">
            <li>① 위치 : 라운지(EAST/WEST)별 2개소가 위치하며, Meeting Room의 종류 및 운영 시간은 아래와 같다.<br />
              <Image
                src={'/images/guestservices/img_guide.png'}
                width={500}
                height={333}
                alt="운영기준"
                className="max-w-full h-auto my-3 mx-auto"
              />
            </li>
            <li>② Meeting Room 종류<br />
              <table className="p-2 w-full border m-2">
                <tbody>
                  <tr>
                    <th className="border font-bold text-center p-2">구분</th><th className="border font-bold text-center p-2">면적(py)</th><th className="border font-bold text-center p-2">수용 인원</th><th className="border font-bold text-center p-2">비 고</th>
                  </tr>
                  <tr>
                    <td className="border text-center p-2">Meeting Room 1</td><td className="border text-center p-2">50py</td><td className="border text-center p-2">64명</td><td className="border text-center p-2">-</td>
                  </tr>
                  <tr>
                    <td className="border text-center p-2">Meeting Room 2</td><td className="border text-center p-2">20py</td><td className="border text-center p-2">15명</td><td className="border text-center p-2">-</td>
                  </tr>
                </tbody>
              </table>
            </li>
            <li>③ 운영 시간
              <table className="p-2 w-full border m-2">
                <tbody>
                  <tr>
                    <th className="border font-bold text-center p-2">구분</th><th className="border font-bold text-center p-2">평일</th><th className="border font-bold text-center p-2">토/일요일(공유일 포함)</th><th className="border font-bold text-center p-2">비 고</th>
                  </tr>
                  <tr>
                    <td className="border text-center p-2">운영 시간</td><td className="border text-center p-2">09:00 ~ 18:00</td><td className="border text-center p-2">미운영</td><td className="border text-center p-2">-</td>
                  </tr>
                </tbody>
              </table>
            </li>
          </ul>
        </li>
        <li>
          2. 관리자는 라운지 관리 운영상 필요하다고 판단하는 경우, 임차인에게 서면 통지 후 라운지 운영 시간을 변경할 수 있다.
        </li>
        <li>
          3. 임차인은 입주한 동에 관계없이 EAST, WEST, Lounge 모두 이용 가능하다.
        </li>
      </ol>

      <h4 className="mt-4 mb-2 font-bold">제 16조 [Meeting Room 이용 요금]</h4>

      <ul>
        <li>1. 임차인은 임대차목적물의 면적에 따라 다음과 같이 Meeting Room 무료 이용 시간을 매월 제공받아 사용할 수 있다.</li>
        <li>2. Meeting Room 무료 이용 시간은 다른 Amenity 시설 이용 시간으로 전용하거나 익월로 이월할 수 없으며, 잔여 무료 이용 시간은 익월 초일 0시에 자동으로 소멸된다.</li>
        <li>3. Meeting Room 무료 이용 시간 제공 기준을 다음과 같이 한다.
          <table className="p-2 w-full border m-2">
            <tbody>
              <tr>
                <th colspan={2} className="border font-bold text-center p-2">구분</th><th className="border font-bold text-center p-2">내용</th>
              </tr>
              <tr>
                <td className="border text-center p-2" rowSpan={2}>무료 이용 시간 제공 기준</td><td className="border text-center p-2">1개층 전체 임차</td><td className="border text-center p-2">1개층당 6시간/개월 제공</td>
              </tr>
              <tr>
                <td className="border text-center p-2">1개층 분할 임차</td><td className="border text-center p-2">
                  200py 미만 1시간/개월 제공<br />
                  200py 이상 400py 미만 2시간/개월 제공<br />
                  400py 이상 600py 미만 3시간/개월 제공<br />
                  600py 이상 800py 미만 4시간/개월 제공<br />
                  800py 이상 1,00py 미만 5시간/개월 제공<br />
                  1,000py 이상 6시간/개월 제공
                </td>
              </tr>
              <tr>
                <td className="border text-center p-2" rowSpan={2}>무료 이용 시간 차감 기준</td><td className="border text-center p-2">Meeting Room 1</td><td className="border text-center p-2">1시간 이용 기준 무료 이용 시간 2시간 차감</td>
              </tr>
              <tr>
                <td className="border text-center p-2">Meeting Room 2</td><td className="border text-center p-2">1시간 이용 기준 무료 이용 시간 1시간 차감</td>
              </tr>
              <tr>
                <td className="border text-center p-2" rowSpan={2} colspan={2}>예약 변경 및 취소</td><td className="border text-center p-2">이용 1일 전까지 취소 및 변경 가능</td>
              </tr>
              <tr>
                <td className="border text-center p-2">이용 당일 취소 및 변경 불가</td>
              </tr>
              <tr>
                <td className="border font-bold text-center" colSpan={3}>&lt;임차인 Meeting Room 무료 이용 시간 제공 기준표&gt;</td>
              </tr>
            </tbody>
          </table>
        </li>
        <li>4. 임차인은 무료 이용 시간 외에도 유료로 Meeting Room을 이용할 수 있다.</li>
      </ul>
    </div>
  );
}
