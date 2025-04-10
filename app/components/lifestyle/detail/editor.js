export default function Editor({ data }) {
  if (!data || typeof data !== "string") return null;
  return <div className="editor" dangerouslySetInnerHTML={{ __html: data }} />;
}
