"use client";
import Error from "next/error";
import Link from "next/link";
import Image from "next/image";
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
    <html lang="ko" style={{ background: "#fff", height: "100%" }}>
      <body style={{ background: "#fff", height: "100%" }}>
        {/* <Error statusCode={404} /> */}
        {pathname !== "" && pathname !== "/" && (
          <div className="w-full h-full flex flex-col items-center justify-center text-center text-f14 xl:text-f22 text-themeBlack font-medium">
            <Image
              src={"/images/icon/icon_error.svg"}
              alt={"error"}
              width={100}
              height={100}
              className="w-[60px] xl:w-[100px] mb-[16px] xl:mb-[20px]"
            />
            <p>
              존재하지 않는 주소를 입력하셨거나,
              <br />
              요청하신 페이지를 찾을 수 없습니다.
            </p>

            <Link
              href="/ko/"
              className="button-basic group bg-themeBlack mt-5 xl:mt-[50px] mx-0 relative border-0 outline-0 overflow-hidden txt text-themeWhite !pt-0 !pb-[4px] ease-in-out duration-100 transition
              before:content-[''] before:block before:absolute before:left-0 before:bottom-[-100%] before:w-full before:h-full before:bg-themeWhite before:z-0 text-center !min-w-0
              hover:text-themeBlack hover:before:bottom-0 hover:before:scale-110 before:ease-in-out before:duration-300 before:transition-all"
            >
              <span className="txt !text-themeWhite group-hover:!text-themeBlack relative z-1 mt-[3px] xl:mt-[4px] !font-semibold">
                홈으로 가기
              </span>
            </Link>
          </div>
        )}
      </body>
    </html>
  );
}
