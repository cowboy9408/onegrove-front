"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Operating2() {
  return (
    <div className="px-[-4px] lg:px-[16px] pb-[20px]">
      <h4 className="mt-4 mb-2 font-bold">제 12조 [Executive Room]</h4>

      <ul>
        <li>
          1. Executive Room 개요<br />
          <table className="p-2 w-full border m-2">
            <tbody>
              <tr>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">구분</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">내용</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">비고</th>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이용 대상</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">원그로브 임차인</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이용 방법</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">원그로브 홈페이지 예약</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">운영 시간</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">평일 09:00 ~ 18:00</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">주말 및 공휴일 휴무</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이용 인원</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">3명</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">최대 4명 이용 가능</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이용 금액</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">시간당 100,000원</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">VAT 별도</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">결제 방법</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이용 완료 후 카드 결제</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">세금계산서 발행 가능</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">주 사용 용도</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">소규모 미팅/간담회 용도</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">간담회, 임원 면접 등</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">기본 구성</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">정수기 / 75인치 TV / 소파(1인&3인) / 탁상</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">PT 가능</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">제공 서비스</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이그제큐티브 전용 패키지 무료제공<br />(인원수 기준 1인당 1세트)</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">스파클링워터(또는 스틸워터)<br />+ 커피(또는 차) + 다과</td>
              </tr>
            </tbody>
          </table>
        </li>
        <li>2. Executive Room 은 각 라운지별 1개소씩 위치하며, 사용 대상은 원그로브 임차인으로 한다.</li>
        <li>3. 이용객은 원그로브 홈페이지를 통하여 예약 후 이용할 수 있다.</li>
        <li>4. 이용객은 미팅룸 무료 시간을 사용하여 Executive Room을 무료로 이용할 수 있다. 이 때, 1시간 예약 시 무료 시간 1시간을 차감한다.</li>
        <li>5. Executive Room 이용 요금은 이용 완료 후 라운지에서 카드결제, 세금계산서 발행의 방법으로 정산한다. 카드 결제의 경우 당일 운영시간 내에 결제하여야 하며, 세금계산서 발행 시에는 입금 기한은 당월 말일까지로 하며 입금일자를 사전에 통지하여야 한다.</li>
        <li>5. Executive Room 예약 변경/취소 규정은 미팅룸 변경/취소 규정을 준용한다.</li>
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
