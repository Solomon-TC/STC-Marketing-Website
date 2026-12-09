/** "★★★★★ 5 Stars" eyebrow for the top of a partner page, in that brand's colors. */
export default function FiveStars({
  starColor,
  className = "",
  style,
}: {
  starColor: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] ${className}`}
      style={style}
    >
      <span className="flex gap-0.5" aria-hidden>
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5" fill={starColor}>
            <path d="M10 1.5l2.6 5.3 5.9.9-4.25 4.1 1 5.8L10 14.9l-5.25 2.7 1-5.8L1.5 7.7l5.9-.9z" />
          </svg>
        ))}
      </span>
      5 Stars
    </p>
  );
}
