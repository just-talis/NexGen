import styles from "./alumni.module.scss";
import Image from "next/image";

export default function Alumni() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div>
          <h2 className={styles.header}>What our Alumni says</h2>
        </div>
        <div className={styles.contentWrapper}>
          <div className={styles.cardsWrapper}>
            <div className={styles.card}>
              <p>
                “Well-structured and cover a wide range of topics, making it
                easy for learners of all levels to grasp complex concepts. The
                instructors are clearly experts in their field, delivering the
                material with enthusiasm and clarity delivering the material
                with enthusiasm and clarity. “
              </p>
              <div className={styles.icon}>
                <Image src="/avatar.svg" alt="Icon" width={37} height={37} />{" "}
                <span>Jack Jones</span>
              </div>
            </div>
            <div className={styles.card}>
              <p>
                “Well-structured and cover a wide range of topics, making it
                easy for learners of all levels to grasp complex concepts. The
                instructors are clearly experts in their field, delivering the
                material
              </p>
              <div className={styles.icon}>
                <Image src="/avatar.svg" alt="Icon" width={37} height={37} />{" "}
                <span>Jack Jones</span>
              </div>
            </div>
            <div className={styles.card}>
              <p>
                “Well-structured and cover a wide range of topics, making it
                easy for learners of all levels to grasp complex concepts. The
                instructors are clearly experts in their field, delivering the
                material with e
              </p>
              <div className={styles.icon}>
                <Image src="/avatar.svg" alt="Icon" width={37} height={37} />{" "}
                <span>Jack Jones</span>
              </div>
            </div>
            <div className={styles.card}>
              <p>
                “Well-structured and cover a wide range of topics, making it
                easy for learners of all levels to grasp complex concepts. The
                instructors are clearly experts in their field, delivering the
                material with enthusiasm and clarity delivering the material
                with enthusiasm and clarity. “
              </p>
              <div className={styles.icon}>
                <Image src="/avatar.svg" alt="Icon" width={37} height={37} />{" "}
                <span>Jack Jones</span>
              </div>
            </div>
            <div className={styles.card}>
              <p>
                “Well-structured and cover a wide range of topics, making it
                easy for learners of all levels to grasp complex concepts. The
                instructors are clearly experts in their field, delivering the
                material with enthusiasm and clarity delivering the material
                with enthusiasm and clarity. “
              </p>
              <div className={styles.icon}>
                <Image src="/avatar.svg" alt="Icon" width={37} height={37} />{" "}
                <span>Jack Jones</span>
              </div>
            </div>
            <div className={styles.card}>
              <p>
                “Well-structured and cover a wide range of topics, making it
                easy for learners of all levels to grasp complex concepts. The
                instructors are clearly experts in their field, delivering the
                material
              </p>
              <div className={styles.icon}>
                <Image src="/avatar.svg" alt="Icon" width={37} height={37} />{" "}
                <span>Jack Jones</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
