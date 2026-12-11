import styles from "./PlaceholderMedia.module.css";

type Props = {
  label: string;
  tone?: string;
  className?: string;
  ratio?: "square" | "wide";
};

export function PlaceholderMedia({
  label,
  tone = "#1f2937",
  className = "",
  ratio = "square",
}: Props) {
  return (
    <div
      className={`${styles.media} ${ratio === "wide" ? styles.wide : styles.square} ${className}`}
      style={{ background: `linear-gradient(145deg, ${tone}, #0b0b0b)` }}
      aria-hidden="true"
    >
      <span>{label}</span>
    </div>
  );
}
