import Alumni from "../components/Alumni";
import Courses from "../components/Courses";
import Plans from "./components/Plans";
import styles from "../courses/page.module.scss";
import Unique from "./components/Unique";
export default function Page() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <h1>
          Learn the skills to build your <span>digital Future</span>
        </h1>
        <p>
          Want to become a trailblazer in the ever-evolving world of tech, enrol
          now and be the pioneer of the Next Generation?
        </p>
      </div>
      <Unique />
      <Courses />
      <Plans />
      <Alumni />
    </main>
  );
}
