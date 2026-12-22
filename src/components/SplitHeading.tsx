export default function SplitHeading({
  text,
  accent,
  as = "h2",
  className = "",
}: {
  text: string;
  accent?: { text: string; className?: string };
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const Tag = as;
  const words = text.split(" ");
  const accentWords = accent ? accent.text.split(" ") : [];

  return (
    <Tag className={`split ${className}`}>
      {words.map((w, i) => (
        <span
          key={`w-${i}`}
          className="word mr-[0.26em]"
          style={{ transitionDelay: `${Math.min(i * 35, 320)}ms` }}
        >
          {w}
        </span>
      ))}
      {accent &&
        accentWords.map((w, i) => (
          <span
            key={`a-${i}`}
            className={`word mr-[0.26em] ${accent.className || "text-[#b85d28]"}`}
            style={{ transitionDelay: `${Math.min((words.length + i) * 35, 420)}ms` }}
          >
            {w}
          </span>
        ))}
    </Tag>
  );
}
