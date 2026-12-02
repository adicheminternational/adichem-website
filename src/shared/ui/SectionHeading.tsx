import "./SectionHeading.css";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
};

export function SectionHeading({
  title,
  subtitle,
  tone = "dark",
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={`section-heading section-heading--${tone} section-heading--${align}`}>
      <h2>{title}</h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  );
}
