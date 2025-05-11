import Alumni from "../components/Alumni";
import Questions from "../components/Questions";
import Tutors from "./components/Tutors";
import styles from "../about/page.module.scss";
import Button from "../components/Button";
import Mission from "./components/Mission";
import Explore from "./components/Explore";

export default function Page() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <h1>
          Embark on a <span>transformative</span> learning journey with{" "}
          <span>NexGen</span> Digital Academy
        </h1>
        <p>
          NexGen Digital Academy is a premier tech school dedicated to helping
          learners of all backgrounds achieve their career goals.
        </p>
        <Button size="large" variant="secondary">
          Start Learning
        </Button>
      </div>
      <Mission />
      <Tutors />
      <Explore />
      <Alumni />
      <Questions />
    </main>
  );
}
