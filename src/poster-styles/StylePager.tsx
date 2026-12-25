import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ARCHIVED_STYLES, TOTAL_STYLES } from "./config";
import styles from "../../styles/StyleChrome.module.css";

/* Shared chrome only: overlay prev/next panel, archive toggle, heart toggle,
   favorites footer.
   Favorites live in localStorage as a sorted JSON array. Each entry is one
   like per style number, exclusive by version: a plain number means the
   current (new) version is liked, a string like "5A" means the archive
   (old) version is liked. Plain numbers written by the earlier round
   migrate as current-version likes. */

const FAVORITES_KEY = "poster-style-favorites";
const FAVORITES_EVENT = "poster-style-favorites-changed";

type Favorite = { style: number; archive: boolean };

function parseFavorite(value: unknown): Favorite | null {
  if (typeof value === "number" && Number.isInteger(value)) {
    return value >= 1 && value <= TOTAL_STYLES
      ? { style: value, archive: false }
      : null;
  }
  if (typeof value === "string") {
    const match = /^(\d+)(A)?$/.exec(value.trim());
    if (!match) return null;
    const style = Number(match[1]);
    return style >= 1 && style <= TOTAL_STYLES
      ? { style, archive: match[2] === "A" }
      : null;
  }
  return null;
}

function serializeFavorites(favorites: Favorite[]): (number | string)[] {
  return favorites.map((favorite) =>
    favorite.archive ? `${favorite.style}A` : favorite.style
  );
}

function sortFavorites(favorites: Favorite[]): Favorite[] {
  const byStyle = new Map<number, Favorite>();
  for (const favorite of favorites) byStyle.set(favorite.style, favorite);
  return Array.from(byStyle.values()).sort((a, b) => a.style - b.style);
}

function readFavorites(): Favorite[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return sortFavorites(
      parsed
        .map(parseFavorite)
        .filter((value): value is Favorite => value !== null)
    );
  } catch {
    return [];
  }
}

function writeFavorites(favorites: Favorite[]) {
  try {
    window.localStorage.setItem(
      FAVORITES_KEY,
      JSON.stringify(serializeFavorites(favorites))
    );
  } catch {
    /* storage unavailable; footer still updates via the event below */
  }
  window.dispatchEvent(
    new CustomEvent<Favorite[]>(FAVORITES_EVENT, { detail: favorites })
  );
}

function formatFavorites(favorites: Favorite[]): string {
  if (favorites.length === 0) return "#";
  return `#${favorites
    .map((favorite) =>
      favorite.archive ? `${favorite.style}A` : `${favorite.style}`
    )
    .join(", ")}`;
}

function useFavorites() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    setFavorites(readFavorites());

    const onLocalChange = (event: Event) => {
      const detail = (event as CustomEvent<Favorite[]>).detail;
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

  /* One like per style number, exclusive by version. Liking the other
     version replaces the like; liking the version already liked removes it. */
  const toggleFavorite = useCallback((styleNumber: number, archive: boolean) => {
    const current = readFavorites();
    const existing = current.find((favorite) => favorite.style === styleNumber);
    const next =
      existing && existing.archive === archive
        ? current.filter((favorite) => favorite.style !== styleNumber)
        : sortFavorites([
            ...current.filter((favorite) => favorite.style !== styleNumber),
            { style: styleNumber, archive },
          ]);
    writeFavorites(next);
  }, []);

  return { favorites, toggleFavorite };
}

type StylePagerProps = {
  currentStyle: number;
  variant?: "utilitarian" | "supergraphics";
  /* True when rendering the archived Path B version at /style/N/archive. */
  archive?: boolean;
};

export function StylePager({ currentStyle, variant, archive }: StylePagerProps) {
  const { favorites, toggleFavorite } = useFavorites();
  const isArchive = archive === true;
  const liked = favorites.find((favorite) => favorite.style === currentStyle);
  const isFavorite = liked !== undefined && liked.archive === isArchive;
  const otherVersionLiked = liked !== undefined && liked.archive !== isArchive;
  const hasArchive = ARCHIVED_STYLES.includes(currentStyle);

  const previousStyle =
    currentStyle === 1 ? TOTAL_STYLES : currentStyle - 1;
  const nextStyle = currentStyle === TOTAL_STYLES ? 1 : currentStyle + 1;
  /* Prev/next stay in archive mode for styles that have an archive and
     fall back to the current version for favorites. */
  const styleHref = (styleNumber: number) =>
    isArchive && ARCHIVED_STYLES.includes(styleNumber)
      ? `/style/${styleNumber}/archive`
      : `/style/${styleNumber}`;

  const versionName = isArchive ? "archive version" : "new version";
  const heartLabel = isFavorite
    ? `Remove like from ${versionName} of style ${currentStyle}`
    : otherVersionLiked
      ? `${isArchive ? "New" : "Archive"} version liked. Like ${versionName} of style ${currentStyle} instead`
      : `Like ${versionName} of style ${currentStyle}`;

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
      <Link href={styleHref(previousStyle)}>
        <a
          className={`${styles.pagerLink} ${styles.pagerPrev}`}
          aria-label={`Previous style, style ${previousStyle}`}>
          <span aria-hidden="true">←</span> Prev
        </a>
      </Link>
      <div
        className={styles.pagerCount}
        aria-label={`Style ${currentStyle} of ${TOTAL_STYLES}${isArchive ? ", archive version" : ""}`}>
        <strong>{String(currentStyle).padStart(2, "0")}</strong>
        <span>/ {String(TOTAL_STYLES).padStart(2, "0")}</span>
        {isArchive ? (
          <span className={styles.pagerArchiveMark}>· Archive</span>
        ) : null}
      </div>
      {hasArchive ? (
        <Link href={isArchive ? `/style/${currentStyle}` : `/style/${currentStyle}/archive`}>
          <a
            className={styles.archiveButton}
            aria-label={
              isArchive
                ? `View new version of style ${currentStyle}`
                : `View archive version of style ${currentStyle}`
            }
            title={
              isArchive
                ? "Back to the new version"
                : "See the old version of this style"
            }>
            {isArchive ? "Current" : "Archive"}
          </a>
        </Link>
      ) : (
        <button
          type="button"
          className={styles.archiveButton}
          disabled
          aria-label={`No archive version of style ${currentStyle}`}
          title="No archive version, this style is unchanged">
          Archive
        </button>
      )}
      <button
        type="button"
        className={styles.heartButton}
        aria-pressed={isFavorite}
        aria-label={heartLabel}
        title={heartLabel}
        onClick={() => toggleFavorite(currentStyle, isArchive)}>
        <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
      </button>
      <Link href={styleHref(nextStyle)}>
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
  const text = formatFavorites(favorites);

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
