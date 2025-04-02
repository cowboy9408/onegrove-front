import Image from "next/image";
import "./style.scss";

export default function KeyVisual({ data }) {
  console.log("KeyVisual data:", data);
  return (
    <div className="key-visual">
      <h1>{data?.img?.title}</h1>
      <h2 className="title3">{data?.img?.subtitle}</h2>
      <Image
        src={data?.img?.src}
        alt={data?.img?.alt || ""}
        width={1920}
        height={958}
      />
    </div>
  );
}
