import "./style.scss";

export default function lifestyleEditor({ data }) {
  if (!data) return null;

  if (typeof data !== "string") return <div className="editor">{data}</div>;

  return (
    <div
      className="editor whitespace-pre-line"
      dangerouslySetInnerHTML={{ __html: data }}
    />
  );
}
