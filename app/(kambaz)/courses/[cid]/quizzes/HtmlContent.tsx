export default function HtmlContent({
  html,
  className = "",
}: {
  html: string;
  className?: string;
}) {
  return (
    <div
      className={`wd-html-content ${className}`}
      dangerouslySetInnerHTML={{ __html: (html ?? "").replaceAll("&nbsp;", " ") }}
    />
  );
}
