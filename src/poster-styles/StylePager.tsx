import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { TOTAL_STYLES } from "./config";
import styles from "../../styles/StyleChrome.module.css";

/* Shared chrome only: overlay prev/next panel, heart toggle, favorites footer.
   Favorites live in localStorage as a sorted JSON array of style numbers. */

const FAVORITES_KEY = "poster-style-favorites";
const FAVORITES_EVENT = "poster-style-favorites-changed";

function readFavorites(): number[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return Array.from(
      new Set(
        parsed.filter(
          (value): value is number =>
            typeof value === "number" &&
            Number.isInteger(value) &&
            value >= 1 &&
            value <= TOTAL_STYLES
        )
      )
    ).sort((a, b) => a - b);
  } catch {
    return [];
  }
}

function writeFavorites(favorites: number[]) {
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  } catch {
    /* storage unavailable; footer still updates via the event below */
  }
  window.dispatchEvent(
    new CustomEvent<number[]>(FAVORITES_EVENT, { detail: favorites })
  );
}

function useFavorites() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    setFavorites(readFavorites());

    const onLocalChange = (event: Event) => {
      const detail = (event as CustomEvent<number[]>).detail;
      setFavorites(Array.isArray(detail) ? detail : readFavorites());
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === FAVORITES_KEY || event.key === null) {
        setFavorites(readFavorites());
      }
    };

    window.addEventListener(FAVORITES_EVENT, onLocalChange);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener(FAVORITES_EVENT, onLocalChange);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const toggleFavorite = useCallback((styleNumber: number) => {
    const current = readFavorites();
    const next = current.includes(styleNumber)
      ? current.filter((value) => value !== styleNumber)
      : [...current, styleNumber].sort((a, b) => a - b);
    writeFavorites(next);
  }, []);

  return { favorites, toggleFavorite };
}

type StylePagerProps = {
  currentStyle: number;
  variant?: "utilitarian" | "supergraphics";
};

export function StylePager({ currentStyle, variant }: StylePagerProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFavorite = favorites.includes(currentStyle);
  const previousStyle =
    currentStyle === 1 ? TOTAL_STYLES : currentStyle - 1;
  const nextStyle = currentStyle === TOTAL_STYLES ? 1 : currentStyle + 1;

  const variantClass =
    variant === "utilitarian"
      ? styles.pagerUtilitarian
      : variant === "supergraphics"
        ? styles.pagerSuper
        : "";

  return (
    <nav
      className={`${styles.pager} ${variantClass}`}
      aria-label="Poster style navigation">
      <Link href={`/style/${previousStyle}`}>
        <a
          className={`${styles.pagerLink} ${styles.pagerPrev}`}
          aria-label={`Previous style, style ${previousStyle}`}>
          <span aria-hidden="true">←</span> Prev
        </a>
      </Link>
      <div
        className={styles.pagerCount}
        aria-label={`Style ${currentStyle} of ${TOTAL_STYLES}`}>
        <strong>{String(currentStyle).padStart(2, "0")}</strong>
        <span>/ {String(TOTAL_STYLES).padStart(2, "0")}</span>
      </div>
      <button
        type="button"
        className={styles.heartButton}
        aria-pressed={isFavorite}
        aria-label={
          isFavorite
            ? `Remove style ${currentStyle} from favorites`
            : `Save style ${currentStyle} as a favorite`
        }
        title={isFavorite ? "Remove from favorites" : "Save as favorite"}
        onClick={() => toggleFavorite(currentStyle)}>
        <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
      </button>
      <Link href={`/style/${nextStyle}`}>
        <a
          className={`${styles.pagerLink} ${styles.pagerNext}`}
          aria-label={`Next style, style ${nextStyle}`}>
          Next <span aria-hidden="true">→</span>
        </a>
      </Link>
    </nav>
  );
}

export function FavoritesFooter() {
  const { favorites } = useFavorites();
  const [copied, setCopied] = useState(false);
  const text =
    favorites.length > 0 ? `#${favorites.join(", ")}` : "#";

  const copyFavorites = useCallback(async () => {
    let succeeded = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        succeeded = true;
      }
    } catch {
      succeeded = false;
    }

    if (!succeeded) {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        succeeded = document.execCommand("copy");
        document.body.removeChild(textarea);
      } catch {
        succeeded = false;
      }
    }

    if (succeeded) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    }
  }, [text]);

  return (
    <footer
      className={styles.favoritesFooter}
      title="Click to copy favorites"
      tabIndex={0}
      role="button"
      aria-label={`Favorite styles: ${text}. Activate to copy.`}
      onClick={copyFavorites}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          void copyFavorites();
        }
      }}>
      <p>{text}</p>
      <span className={styles.favoritesHint} aria-live="polite">
        {copied ? "copied" : "click to copy"}
      </span>
    </footer>
  );
}
