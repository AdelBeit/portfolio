import Head from "next/head";
import type { GetServerSideProps } from "next";
import { useState } from "react";
import styles from "../styles/Bookmarks.module.css";
import { bookmarks } from "../src/data/bookmarks";

type Props = { projects: typeof bookmarks; unlocked: boolean };

export const getServerSideProps: GetServerSideProps<Props> = async ({ req, res }) => {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  const { BOOKMARK_COOKIE, validSession } = await import("../src/server/bookmark-auth");
  const unlocked = validSession(req.cookies[BOOKMARK_COOKIE]);
  return { props: { unlocked, projects: unlocked ? bookmarks : [] } };
};

export default function Bookmarks({ unlocked, projects }: Props) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");

  async function unlock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const response = await fetch("/api/bookmarks/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (response.ok) return window.location.reload();
      setError(response.status === 401 ? "Incorrect passcode." : "Unable to unlock bookmarks.");
    } catch {
      setError("Unable to unlock bookmarks.");
    }
  }

  return (
    <main className={styles.page}>
      <Head><title>Bookmarks</title><meta name="robots" content="noindex, nofollow" /></Head>
      <div className={styles.content}>
        <h1>Bookmarks</h1>
        {unlocked ? (
          <ul className={styles.list}>
            {projects.map(({ name, url }) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a></li>)}
          </ul>
        ) : (
          <form className={styles.form} onSubmit={unlock}>
            <label htmlFor="passcode">Passcode</label>
            <input id="passcode" type="password" value={passcode} onChange={(event) => setPasscode(event.target.value)} autoComplete="current-password" maxLength={256} required />
            <button type="submit">Unlock</button>
            {error && <p className={styles.error} role="alert">{error}</p>}
          </form>
        )}
      </div>
    </main>
  );
}
