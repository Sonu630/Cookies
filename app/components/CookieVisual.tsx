export default function CookieVisual({
  value,
  alt,
  emojiClassName = "text-7xl",
  imgClassName = "h-full w-full object-cover",
}: {
  value?: string | null;
  alt: string;
  emojiClassName?: string;
  imgClassName?: string;
}) {
  const isImage =
    typeof value === "string" &&
    (value.startsWith("http://") ||
      value.startsWith("https://") ||
      value.startsWith("/"));

  if (isImage) {
    return (
      <img
        src={value}
        alt={alt}
        referrerPolicy="no-referrer"
        className={imgClassName}
      />
    );
  }

  return (
    <span className={`${emojiClassName} select-none`}>{value || "🍪"}</span>
  );
}