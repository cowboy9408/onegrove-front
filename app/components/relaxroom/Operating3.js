"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Operating3() {
  return (
    <div className="px-[-4px] lg:px-[16px] pb-[20px]">
      <h4 className="mt-4 mb-2 font-bold">제 22조 [Relax Room 위치 및 운영]</h4>

      <ul>
        <li>1. Relax Room은 각 라운지별 1개소씩 위치하며, Relax Room의 종류 및 운영 시간은 다음과 같다.<br />
          <p className="p-2">(1) Relax Room 위치</p>
          <Image
            src={'/images/guestservices/img_guide2.png'}
            width={500}
            height={333}
            alt="운영기준"
            className="max-w-full h-auto my-3 mx-auto"
          />

          <p className="p-2">(2) Relax Room 종류</p>
          <table className="p-2 w-full border m-2">
            <tbody>
              <tr>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">구분</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">개소</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">비 고</th>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">Relax Room (남)</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">8개실</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">EAST/WEST 각 8개실</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">Relax Room (여)</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">7개실</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">EAST/WEST 각 7개실</td>
              </tr>
            </tbody>
          </table><br />

          <p className="p-2">(3) 운영 시간</p>
          <table className="p-2 w-full border m-2">
            <tbody>
              <tr>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">구분</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">평일</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">토·일요일(공휴일 포함)</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">비고</th>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">운영 시간</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">09:00 ~ 18:00</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">미운영</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
              </tr>
            </tbody>
          </table><br />
        </li>
        <li>1. 관리자는 Relax Room 관리 운영상 필요하다고 판단하는 경우, 임차인에게 서면 통지 후 Relax Room 운영 시간을 변경할 수 있다.</li>
        <li>2. 임차인은 입주한 동에 관계없이 EAST, WEST Lounge 모두 이용 가능하다.</li>
      </ul>

      <h4 className="mt-4 mb-2 font-bold">제 23조 [Relax Room 이용 방법]</h4>

      <ul>
        <li>1. Relax Room 이용 대상은 건물 입주사 임직원이며, 1일 1회 최대 50분간 이용할 수 있다.</li>
        <li>2. Relax Room의 이용 요금은 무료로 한다.</li>
        <li>3. 이용객은 원그로브 홈페이지를 통하여 Relax Room 이용을 예약할 수 있으며, Relax Room 입장 시 신분증을 컨시어지에 보관 후 Relax Room 번호가 적힌 카드를 수령하여 입장한다.</li>
        <li>4. 이용객은 퇴실 시간 전까지 이용한 Relax Room 정리를 마친 후 퇴실하여야 하며, Relax Room 카드를 컨시어지에 반납하고 신분증을 반환받는다.</li>
        <li>5. 직원은 이용 종료 10분 전에 유선으로 이용 종료 시간을 안내하며, 이용객이 퇴실 시간 이후에도 퇴실하지 않는 경우 직접 방문하여 퇴실을 안내한다.</li>
      </ul>


      <h4 className="mt-4 mb-2 font-bold">제 24조 [Relax Room 예약 방법]</h4>

      <ul>
        <li>1. 이용객은 원그로브 홈페이지(https://onegrove.kr) 또는 모바일 어플리케이션을 이용하여 Relax Room이용을 예약할 수 있으며, 당일 현장 예약은 불가하다.</li>
        <li>2. Relax Room 예약은 매일 07시에 오픈되며, 선착순으로 진행된다.</li>
        <li>3. Relax Room 예약 내역의 변경/취소는 이용 20분 이전까지 가능하며, 이용 전 20분 이내에는 예약 변경/취소가 불가하다.</li>
      </ul>


      <h4 className="mt-4 mb-2 font-bold">제 25조 [Relax Room 이용 유의 사항]</h4>

      <ul>
        <li>1. Relax Room은 예약제로만 운영 되며, 예약 정보가 없을 경우 이용할 수 없다.</li>
        <li>2. Relax Room 내에서는 음식물 섭취가 일체 금지되며, 음식물 반입 또는 섭취가 확인되는 경우 이용객은 관리자의 통제에 따라 퇴장하여야 한다.</li>
        <li>3. Relax Room 내에서는 음악 또는 영상 시청 시 헤드폰 또는 이어폰을 이용하여야 하며, 휴대폰은 진동으로 하여야 한다. 또한, 기타 소음이 발생하지 않도록 이용객 자체적으로 조치하여야 한다.<br />
          관리자의 요청에도 지속해서 소음이 발생하는 경우 관리자는 이용객에게 퇴장을 요구할 수 있으며, 이용객은 관리자의 통제에 따라 퇴장하여야 한다.</li>
        <li>4. Relax Room 이용 시간은 실제 사용 여부와 관계없이 이용 시작부터 차감되며, 이용객은 실제 사용 시간을 사유로 사용 시간 연장을 요청할 수 없다.</li>
        <li>5. Relax Room 이용 시 컨시어지에서는 귀중품 보관 서비스를 제공하지 않으며, 이용객은 개인 물품을 이용객의 책임으로 보관하여야 한다.<br />임대인 및 관리자, 직원은 현금 또는 귀중품 등의 분실, 도난에 대하여 책임을 지지 않는다.</li>
      </ul>





      <h4 className="mt-4 mb-2 font-bold">별첨 1. Amenity 유선 번호</h4>
      <table className="p-2 w-full border m-2">
        <tbody>
          <tr>
            <th className="border font-bold text-center p-2 text-f12 lg:text-f14" colSpan={2}>구분</th>
            <th className="border font-bold text-center p-2 text-f12 lg:text-f14">유선번호</th>
            <th className="border font-bold text-center p-2 text-f12 lg:text-f14">비 고</th>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={4}>Reception</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">A 동</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">02-6444-7502 ~ 7503</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">B 동</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">02-6444-7504 ~ 7505</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left"></td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">C 동</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">02-6444-7506 ~ 7507</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left"></td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">D 동</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">02-6444-7508 ~ 7509</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left"></td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>Grove Lounge</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">EAST</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">02-6444-7514</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left"></td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">WEST</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">02-6444-7515</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left"></td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>Concierge</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">EAST</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">02-6444-7510</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">FAX) 02-6444-7511</td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">WEST</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">02-6444-7512</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">FAX) 02-6444-7513</td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>Meeting Room</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">EAST</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">컨시어지 문의</td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">WEST</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">컨시어지 문의</td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>Relax Room</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">EAST</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">컨시어지 문의</td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">WEST</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">컨시어지 문의</td>
          </tr>
        </tbody>
      </table>

    </div>
  );
}
