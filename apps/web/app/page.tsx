import { Motion } from "./Motion";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <header className={styles.nav}>
        <span className={styles.brand}>shipshot</span>
        <a
          className={styles.navLink}
          href="https://github.com/siddreddy07/shipshot"
        >
          GitHub
        </a>
      </header>

      <Motion>
        <main className={styles.hero}>
          <h1>
            <span data-rise>Show what</span>
            <span data-rise className={styles.shine}>
              you shipped.
            </span>
          </h1>
          <p data-rise>Your coding session, turned into a post with proof.</p>
          <p className={styles.post} data-post>
            “Day 12: added dark mode. My eyes at 2am say thanks.”
          </p>
        </main>
      </Motion>
    </>
  );
}
