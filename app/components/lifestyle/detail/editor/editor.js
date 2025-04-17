export default function Editor({ data }) {
  if (!data) return null;

  if (typeof data !== "string") return <div className="editor">{data}</div>;
  console.log(data);

  return <div className="editor" dangerouslySetInnerHTML={{ __html: data }} />;
}
