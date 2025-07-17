"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function Operating() {
  return (
    <div className="px-[-4px] lg:px-[16px] pb-[20px]">

      <h4 className="mt-4 mb-2 font-bold">제 17조 [미팅룸 위치 및 운영]</h4>
      <ol>
        <li>1. 미팅룸은 각 라운지별로 2개소가 위치하며, 미팅룸의 종류 및 운영 시간은 다음과 같다
          <ul className="p-2">
            <li>① Meeting Room 위치<br />
              <Image
                src={'/images/guestservices/img_guide3.png'}
                width={444}
                height={357}
                alt="운영기준"
                className="max-w-full h-auto my-3 mx-auto"
              />
            </li>
            <li>② Meeting Room 종류<br />
              <table className="p-2 w-full border m-2">
                <tbody>
                  <tr>
                    <th className="border font-bold text-center p-2 text-f12 lg:text-f14">구분</th>
                    <th className="border font-bold text-center p-2 text-f12 lg:text-f14">면적(py)</th>
                    <th className="border font-bold text-center p-2 text-f12 lg:text-f14">수용 인원</th>
                    <th className="border font-bold text-center p-2 text-f12 lg:text-f14">비 고</th>
                  </tr>
                  <tr>
                    <td className="border p-2 text-f12 lg:text-f14 text-left">Meeting Room 1</td><td className="border p-2 text-f12 lg:text-f14 text-left">50py</td><td className="border p-2 text-f12 lg:text-f14 text-left">64명</td><td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
                  </tr>
                  <tr>
                    <td className="border p-2 text-f12 lg:text-f14 text-left">Meeting Room 2</td><td className="border p-2 text-f12 lg:text-f14 text-left">20py</td><td className="border p-2 text-f12 lg:text-f14 text-left">14명</td><td className="border p-2 text-f12 lg:text-f14 text-left">최대 26명 이용 가능</td>
                  </tr>
                </tbody>
              </table>
            </li>
            <li>③ 운영 시간
              <table className="p-2 w-full border m-2">
                <tbody>
                  <tr>
                    <th className="border font-bold text-center p-2 text-f12 lg:text-f14">구분</th>
                    <th className="border font-bold text-center p-2 text-f12 lg:text-f14">평일</th>
                    <th className="border font-bold text-center p-2 text-f12 lg:text-f14">토/일요일(공유일 포함)</th>
                    <th className="border font-bold text-center p-2 text-f12 lg:text-f14">비 고</th>
                  </tr>
                  <tr>
                    <td className="border p-2 text-f12 lg:text-f14 text-left">운영 시간</td><td className="border p-2 text-f12 lg:text-f14 text-left">09:00 ~ 18:00</td><td className="border p-2 text-f12 lg:text-f14 text-left">미운영</td><td className="border p-2 text-f12 lg:text-f14 text-left">-</td>
                  </tr>
                </tbody>
              </table>
            </li>
          </ul>
        </li>
        <li>
          2. 임차인은 입주한 동에 관계없이 EAST, WEST, Lounge 모두 이용 가능하다.
        </li>
        <li>
          3. 관리자는 라운지 관리 운영상 필요하다고 판단하는 경우, 임차인에게 서면 통지 후 라운지 운영 시간을 변경할 수 있다.
        </li>
      </ol>

      <h4 className="mt-4 mb-2 font-bold">제 18조 [Meeting Room 이용 요금]</h4>

      <ul>
        <li>1. 임차인은 임대차목적물의 면적에 따라 매월 미팅룸 무료 이용 시간을 제공받아 사용할 수 있다. </li>
        <li>2. 미팅룸 무료 이용 시간은 익월로 이월할 수 없으며, 잔여 무료 이용 시간은 익월 초일 0시에 자동으로 소멸된다.</li>
        <li>3. 미팅룸 무료 이용 시간 제공 기준을 다음과 같이 한다.
          <table className="p-2 w-full border m-2">
            <tbody>
              <tr>
                <th colSpan={2} className="border font-bold text-center p-2 text-f12 lg:text-f14">구분</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">내용</th>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>무료 이용 시간 제공 기준</td><td className="border p-2 text-f12 lg:text-f14 text-left">1개층 전체 임차</td><td className="border p-2 text-f12 lg:text-f14 text-left">1개층당 8시간/개월 제공</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">1개층 분할 임차<br />(전용면적 기준)</td><td className="border p-2 text-f12 lg:text-f14 text-left">
                  400py 미만 2시간/개월 제공<br />
                  400py 이상 800py 미만 4시간/개월 제공<br />
                  800py 이상 한 개 층 미만 6시간/개월 제공
                </td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>무료 이용 시간 차감 기준</td><td className="border p-2 text-f12 lg:text-f14 text-left">Meeting Room 1</td><td className="border p-2 text-f12 lg:text-f14 text-left">1시간 이용 기준 무료 이용 시간 2시간 차감</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">Meeting Room 2</td><td className="border p-2 text-f12 lg:text-f14 text-left">1시간 이용 기준 무료 이용 시간 1시간 차감</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2} colSpan={2}>예약 변경 및 취소</td><td className="border p-2 text-f12 lg:text-f14 text-left">이용 1일 전까지 취소 및 변경 가능</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이용 당일 취소 및 변경 불가</td>
              </tr>
              <tr>
                <td className="border font-bold text-center" colSpan={3}>&lt;임차인 Meeting Room 무료 이용 시간 제공 기준표&gt;</td>
              </tr>
            </tbody>
          </table>
        </li>
        <li>4. 임차인은 무료 이용 시간 외에도 다음 표와 같이 비용을 부담하고 유료로 미팅룸을 이용할 수 있다.<br />
          <table className="p-2 w-full border m-2">
            <tbody>
              <tr>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">구분</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14" colSpan={2}>내용</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">비고</th>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>이용 요금</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">Meeting Room 1</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">시간당 200,000원(VAT 별도)</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>1시간 단위 예약 가능</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">Meeting Room 2</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">시간당 100,000원(VAT 별도)</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={4}>예약 변경 및 취소 수수료</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이용 3 영업일 전</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">변경/취소 가능</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={4}></td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">이용 3 영업일 이내</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">변경/취소 시 수수료 20%</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>이용 당일</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">변경 시 수수료 20%</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">취소 시 수수료 100%</td>
              </tr>
              <tr>
                <td className="border font-bold text-center" colSpan={4}>&lt;미팅룸 이용 요금 기준표&gt;</td>
              </tr>
            </tbody>
          </table>
        </li>
      </ul>
      <h4 className="mt-4 mb-2 font-bold">제 19조 [미팅룸 예약 방법]</h4>

      <table className="p-2 w-full border m-2">
        <tbody>
          <tr>
            <th className="border font-bold text-center p-2 text-f12 lg:text-f14">순서</th>
            <th className="border font-bold text-center p-2 text-f12 lg:text-f14">내용</th>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">1</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">
              원그로브 홈페이지 또는 App을 이용하여 예약 신청<br />(당일 이용 또는 1~3영업일 이내 이용 시 컨시어지 유선 예약)
            </td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">2</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">
              예약 신청 내용 확인 후 견적서 회신 (컨시어지 → 이용객)
            </td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">3</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">
              견적서 확인 후 3영업일 이내 예약 확정 메일 회신 (이용객 → 컨시어지)<br />
              (3영업일 이내 예약 확정 의사를 표시하지 않을 경우 예약 취소됨)
            </td>
          </tr>
          <tr>
            <td className="border p-2 text-f12 lg:text-f14 text-left">4</td>
            <td className="border p-2 text-f12 lg:text-f14 text-left">
              예약 확정 처리 및 알림톡 발송
            </td>
          </tr>
        </tbody>
      </table>

      <ul>
        <li>1. 이용객은 원그로브 홈페이지(https://onegrove.kr) 또는 모바일 어플리케이션을 이용하여 미팅룸 이용을 예약할 수 있다. 단, 당일 또는 예약일로부터 1~3 영업일 이내 미팅룸 이용을 희망하는경우에는 컨시어지에 연락하여 예약을 진행한다.</li>
        <li>2. 이용객이 미팅룸을 예약하면, 컨시어지 직원은 예약 신청 내역을 확인하고 예약 신청일로부터 3영업일 이내에 이용객에게 구체적인 미팅룸 이용 견적서(이하 “미팅룸 견적서”)를 제공한다.</li>
        <li>3. 이용객은 미팅룸 견적서를 확인하고 견적서를 수령한 날로부터 3영업일 이내에 예약 확정 의사를 컨시어지에 서면으로 표시하여야 한다.<br />이용객이 3영업일 이내에 예약 확정 의사를 표시하지 않은 경우, 자동으로 예약 신청은 취소된다.</li>
        <li>4. 컨시어지 직원은 이용객이 예약 확정 의사를 표시하면 홈페이지/App 상의 예약 신청 내역을 예약 확정으로 변경하고 확정 이메일을 발송함으로써 예약 절차가 완료된다.</li>
        <li>5. 이용객은 미팅룸 이용 대금을 미팅룸 이용을 완료한 이후 컨시어지에서 카드결제 또는 세금계산서 발행의 방법으로 지불하여야 한다.<br />
        카드결제는 미팅룸 이용 당일 컨시어지운영 시간(09:00~18:00) 중에 컨시어지에 방문하여 결제하여야 한다.<br />
        세금계산서 발행 시 입금 기한은 해당 월의 말일까지로 하며, 입금 일자를 사전에 컨시어지에 통보하여야 한다.</li>
        <li>6. 미팅룸 예약 변경/취소 시 수수료가 발생할 수 있으며, 수수료율은 본 규정 제18조에 따른다.</li>
      </ul>

      <h4 className="mt-4 mb-2 font-bold">제 20조 [미팅룸 패키지 이용 방법]</h4>

      <ul>
        <li>1. 이용객은 미팅룸 이용 시 별도 요금을 부담하고 아래 표의 미팅룸 패키지를 이용할 수 있으며, 미팅룸 패키지의 이용 여부와 이용 요금은 미팅룸 견적서 작성 시에 협의하여 확정한다.<br />

          <p className="text-right pt-2 px-2">[단위 : 원, VAT 포함]</p>
          <table className="p-2 w-full border m-2">
            <tbody>
              <tr>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">구분</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">구성(PKG별 택 1)</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">이용 요금</th>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>Meeting Room PKG#1<br />(베이직 PKG)</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">생수</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">1,000</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">아메리카노&생수</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">4,500</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>Meeting Room PKG#2<br />(베이직 PKG)</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">초코머핀&아메리카노&생수</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">8,000</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">초코머핀&TEA&생수</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">10,000</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={2}>Meeting Room PKG#3<br />(베이직 PKG)</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">휘낭시에&아메리카노&생수</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">8,000</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">휘낭시에&TEA&생수</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">10,000</td>
              </tr>
            </tbody>
          </table>
          <p className="text-left px-2 pb-2">* EAST의 경우 ‘1837 블랙퍼스트’를, WEST는 ‘이터널썸머티’를 제공함</p>

        </li>
        <li>2. 미팅룸 패키지 이용 시 최소 발주 수량은 10세트이며, 5영업일 전까지 컨시어지에 신청하여야 한다.</li>
        <li>3. 미팅룸 패키지 이용 변경/취소에 대한 취소 수수료는 다음과 같다.<br />
          <p className="text-right pt-2 px-2">[단위 : 원, VAT 포함]</p>
          <table className="p-2 w-full border m-2">
            <tbody>
              <tr>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14" colSpan={2}>구분</th>
                <th className="border font-bold text-center p-2 text-f12 lg:text-f14">취소 수수료</th>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left" rowSpan={3}>미팅룸 패키지<br />취소 수수료</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">3일 이전 변경/취소 시</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">미팅룸 패키지 이용 금액의 0%</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">3일 이내 변경/취소 시</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">미팅룸 패키지 이용 금액의 30%</td>
              </tr>
              <tr>
                <td className="border p-2 text-f12 lg:text-f14 text-left">당일 변경/취소 시</td>
                <td className="border p-2 text-f12 lg:text-f14 text-left">미팅룸 패키지 이용 금액의 100%</td>
              </tr>
            </tbody>
          </table>
          <p className="text-left px-2 pb-2">* 영업일 기준</p>
        
        
        
        </li>
      </ul>

      <h4 className="mt-4 mb-2 font-bold">제 21조 [미팅룸 이용 유의 사항]</h4>

      <ul>
        <li>1. 미팅룸 예약은 당월부터 최대 익월까지 가능하다. 명확히 하면, 해당월의 초일부터 2개월까지 미팅룸 예약을 신청할 수 있다.</li>
        <li>2. 미팅룸은 이용 15분 전 오픈 되며, 이용객은 이 때 입장하여 미팅룸 이용을 위한 준비를 할 수 있다.</li>
        <li>3. 이용객은 미팅룸 이용 후 종료 15분 후까지 미팅룸 정리를 마치고 퇴실하여야 한다.<br />종료 15분을 초과하여 퇴실하는 경우 1시간 사용 요금을 추가로 부담하여야 한다.</li>
        <li>4. 미팅룸 이용 시간은 실제 사용 여부와 관계없이 이용 시작 시간부터 차감되며, 이용객은 실제 사용 시간을 사유로 사용 시간 연장을 요청할 수 없다.</li>
        <li>5. 이용객은 미팅룸 이용 시에 외부 장비를 사용하는 경우, 예약 확정 전에 해당 내용을 통지하여야 하며, 관리자와 협의 후 외부 장비를 설치 및 철거하여야 한다.</li>
        <li>6. 임차인이 미팅룸 이용을 위하여 반입하는 물품은 임차인의 책임과 비용으로 반입·반출하여야 한다. 미팅룸 이용간 발생한 쓰레기 및 폐기물 역시 임차인의 책임과 비용으로 이를 처리하여야 한다.</li>
        <li>7. 미팅룸 내에서는 미팅룸 패키지 외 음식물의 반입 및 취식은 불가하다.</li>
        <li>8. 이용객의 고의 또는 과실로 시설물에 파손, 손상, 변형이 발생한 경우, 관리자는 이에 대하여 배상을 요구할 수 있고, 이용객은 이에 대하여 배상하여야 한다.</li>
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
