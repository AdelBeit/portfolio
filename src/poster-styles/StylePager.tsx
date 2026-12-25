import Link from "next/link";
import { TOTAL_STYLES } from "./config";
import styles from "../../styles/PosterStyles.module.css";

type StylePagerProps = {
  currentStyle: number;
  variant: "utilitarian" | "supergraphics";
};

export function StylePager({ currentStyle, variant }: StylePagerProps) {
  const previousStyle =
    currentStyle === 1 ? TOTAL_STYLES : currentStyle - 1;
  const nextStyle = currentStyle === TOTAL_STYLES ? 1 : currentStyle + 1;

  return (
    <nav
      className={`${styles.pager} ${
        variant === "utilitarian" ? styles.pagerUtilitarian : styles.pagerSuper
      }`}
      aria-label="Poster style navigation">
      <Link href={`/style/${previousStyle}`}>
        <a aria-label={`Previous style, style ${previousStyle}`}>
          <span aria-hidden="true">←</span> Prev
        </a>
      </Link>
      <div className={styles.pagerCount} aria-label={`Style ${currentStyle} of ${TOTAL_STYLES}`}>
        <strong>{String(currentStyle).padStart(2, "0")}</strong>
        <span>/ {String(TOTAL_STYLES).padStart(2, "0")}</span>
      </div>
      <Link href={`/style/${nextStyle}`}>
        <a aria-label={`Next style, style ${nextStyle}`}>
          Next <span aria-hidden="true">→</span>
        </a>
      </Link>
    </nav>
  );
}
