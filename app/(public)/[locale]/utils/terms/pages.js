// "use client";
//
// import { useLocale, useTranslations } from "next-intl";
// import LineBanner from "@/app/components/common/LineBanner/page";
// import React from "react";
// import useSWR from "swr";
// import _axios from "@/app/lib/axios";
//
// const fetcherOnly = (url) => _axios.get(url).then((res) => res.data || []);
//
// export default function TermsPage() {
//   const dict = useTranslations();
//   const currentLocale = useLocale();
//
//   // 공통 하단 배너
//   const { data: banner } = useSWR(
//     currentLocale ? `/api/v1/banner/detail/bn0101?lang=${currentLocale}` : null,
//     fetcherOnly,
//   );
//
//   const content = {}; // todo 추후 데이터 삽입
//
//   return (
//     <>
//       <div className="policy-wrap">
//         <h1>{dict("util.terms.title")}</h1>
//         <div className="mt-5 lg:mt-10">
//           <h2 className="mt-5 text-f20 lg:text-f28">
//             서비스 및 웹사이트 이용약관
//           </h2>
//           <h3>제1장 서비스 이용약관</h3>
//
//           <section>
//             <h4>제 1 조 (목적)</h4>
//             <p>
//               이 약관(“S2W 서비스 및 웹사이트 이용약관”)은 (주)
//               에스투더블유(이하 &#34;회사&#34;라고 합니다)이 데이터 인텔리전스
//               서비스 및 이와 관련된 제반 서비스(이하 &#34;서비스&#34;)의 이용과
//               관련하여 회원과 회사 간에 필요한 사항을 규정함을 목적으로 합니다.
//               회사가 새로운 서비스를 개시하는 경우 별도의 약관으로 정하는 바가
//               없는 한, 해당 새로운 서비스도 본 약관에 따라 제공됩니다.
//             </p>
//           </section>
//         </div>
//       </div>
//       <div className="mt-[80px] lg:mt-[150px]">
//         <LineBanner data={banner} />
//       </div>
//     </>
//   );
// }
