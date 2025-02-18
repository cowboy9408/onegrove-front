import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        position: "fixed",
        bottom: "0px",
        height: "50px",
        width: "100%",
        padding: "10px 30px",
        borderTop: "1px solid green",
      }}
    >
      <div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>원그로브</h3>
            <ul style={{ listStyle: "none" }}>
              <li>
                <Link href="/about">소개</Link>
              </li>
              <li>
                <Link href="/contact">문의하기</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
