'use client';
import Error from 'next/error';
import Link from 'next/link'
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";


export default function NotFound() {
  const pathname = usePathname();
  const router = useRouter();
  // useEffect(() => {
  //   if( pathname === "/") {
  //     router.push("/ko/");
  //   }
  // }, [pathname, router]);
  return (
    <html lang="ko" style={{background: '#000', height: '100%'}}>
      <body style={{background: '#000', height: '100%'}}>
        {/* <Error statusCode={404} /> */}
        ${(pathname !== "" && pathname !== "/") && (
          <div style={{color: '#fff', textAlign: 'center', position: 'relative', top: '45%'}}>
            찾으시는 페이지가 없습니다.<br />
            <Link href="/ko/" style={{color: '#fff', textDecoration: "undeline"}}>One Grove 메인 가기</Link>
          </div>
        )}
      </body>
    </html>
  );
}