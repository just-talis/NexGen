import Decision from "@/app/decision/components";
import styles from "./page.module.scss";
import Questions from "@/app/components/Questions";
export default function Page() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.hero_section}>
          <h1>UI/UX Design</h1>
          <p>
            Dive into the world of UI/UX design and transform your ideas into
            experiences users love. Learn the secrets of visual design,
            understand user needs, and build beautiful, intuitive products that
            make a difference.
          </p>
          <div className={styles.hero_btn}>
            <button>Design</button>
            <button>Wireframes</button>
            <button>Design Principles</button>
            <button>UX Research</button>
            <button>Design Thinking</button>
            <button>...</button>
          </div>
        </div>
        <div>
          <div></div>
        </div>
      </div>
      <Decision />
      <Questions />
    </main>
  );
}
