import "./PlaceholderImage.css";

type PlaceholderImageProps = {
  label: string;
  tone?: "forest" | "gold" | "slate" | "diesel" | "octane" | "cleaner";
  ratio?: "hero" | "square" | "wide" | "phone" | "thumb";
  className?: string;
  showLabel?: boolean;
};

export function PlaceholderImage({
  label,
  tone = "forest",
  ratio = "wide",
  className = "",
  showLabel = true,
}: PlaceholderImageProps) {
  return (
    <div
      className={`placeholder-image placeholder-image--${tone} placeholder-image--${ratio} ${className}`.trim()}
      role="img"
      aria-label={label}
    >
      {showLabel ? <span>{label}</span> : null}
    </div>
  );
}
