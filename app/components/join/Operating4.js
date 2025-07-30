"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Operating3() {
  return (
    <div className="px-[-4px] lg:px-[16px] pb-[20px]">
      <h4 className="mt-4 mb-2 font-bold">제7조 [방문객 방문 등록 및 출입카드 발급 절차]</h4>

      <ul>
        <li>1. 출입카드 발급 대상은 빌딩 오피스 임차인 방문객으로 한다.</li>
        <li>2. 빌딩 방문객은 원그로브 홈페이지를 통하여 사전 방문 등록을 할 수 있다.<br />
          방문객은 사전 방문 예약 알림톡(문자메세지)과 함께 신분증을 리셉션에 제출하고 출입카드를 수령하여 출입할 수 있다.<br />
          방문객은 방문 당일 퇴실과 함께 출입카드를 반납하여야 하며, 리셉션 직원은 출입카드 반납 시에 신분증을 방문객에게 반환한다.</li>
        <li>3. 사전 방문 예약을 하지 않은 방문객은 임차인의 동행 하에 출입할 수 있다.</li>
        <li>4. 임차인은 VIP 또는 외국인 방문객 등 별도 안내가 필요한 경우, 방문 예정일로부터 3영업일 이전까지 관리자에게 출입 협조를 요청하여야 한다.</li>
        <li>5. 방문객은 출입카드를 분실한 경우 즉시 관리자에게 신고하여야 하며, 신고 이전 분실된 출입카드로 인하여 발생한 보안 및 관리 사고에 대하여 임대인 및 관리자는 그 책임을 지지 않는다.</li>
        <li>6. 방문객은 출입카드를 분실한 경우, 분실된 출입카드 1장당 20,000원(VAT포함)의 분실 수수료를 부담하여야 하며, EAST/WEST 컨시어지에서 카드 결제 방법으로 분실 수수료를 납부하여야 한다.</li>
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
