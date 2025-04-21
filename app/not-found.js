'use client';
import Error from 'next/error';
import Link from 'next/link'

export default function NotFound() {
  return (
    <html lang="ko" style={{background: '#000', height: '100%'}}>
      <body style={{background: '#000', height: '100%'}}>
        {/* <Error statusCode={404} /> */}
          <div style={{color: '#fff', textAlign: 'center', position: 'relative', top: '45%'}}>
            찾으시는 페이지가 없습니다.<br />
            <Link href="/ko/" style={{color: '#fff'}}>One Grove 메인 가기</Link>
          </div>
      </body>
    </html>
  );
}