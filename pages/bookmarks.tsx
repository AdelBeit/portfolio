import Head from "next/head";
import Link from "next/link";
import type { GetServerSideProps } from "next";
import { useState } from "react";
import styles from "../styles/Bookmarks.module.css";

type Project = { name: string; url: string };
type Props = { unlocked: boolean; projects: Project[] };

export const getServerSideProps: GetServerSideProps<Props> = async ({ req, res }) => {
  res.setHeader("Cache-Control", "private, no-store, max-age=0");
  const { BOOKMARK_COOKIE, validSession } = await import("../src/server/bookmark-auth");
  const unlocked = validSession(req.cookies[BOOKMARK_COOKIE]);
  return {
    props: {
      unlocked,
      projects: unlocked ? [{ name: "Scribblers", url: "https://scribblers-production.up.railway.app/" }] : [],
    },
  };
};

export default function Bookmarks({ unlocked, projects }: Props) {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function unlock(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/bookmarks/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (response.ok) {
        window.location.reload();
        return;
      }
      setError(response.status === 401 ? "Incorrect passcode. Try again." : "Unable to unlock bookmarks right now.");
    } catch {
      setError("Unable to unlock bookmarks right now.");
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <Head><title>Bookmarks | Adel Beit</title><meta name="robots" content="noindex, nofollow" /></Head>
      <main className={styles.page}>
        <div className={styles.content}>
          <Link href="/"><a className={styles.back}>← Portfolio</a></Link>
          <p className={styles.eyebrow}>PERSONAL INDEX</p>
          <h1>Bookmarks</h1>
          {unlocked ? (
            <>
              <p className={styles.intro}>A short list of projects to revisit and talk about.</p>
              <ul className={styles.list}>
                {projects.map((project) => (
                  <li key={project.url}>
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      <span>{project.name}</span><span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <form onSubmit={unlock} className={styles.form}>
              <p className={styles.intro}>Enter your passcode to open your project list.</p>
              <label htmlFor="passcode">Passcode</label>
              <input id="passcode" type="password" value={passcode} onChange={(event) => setPasscode(event.target.value)} autoComplete="current-password" required maxLength={256} />
              <button type="submit" disabled={pending}>{pending ? "Unlocking…" : "Unlock"}</button>
              {error && <p className={styles.error} role="alert">{error}</p>}
            </form>
          )}
        </div>
      </main>
    </>
  );
}
