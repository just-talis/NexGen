import styles from "./questions.module.scss";
import Image from "next/image";

export default function Questions() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div>
          <h2 className={styles.header}>Frequently Asked Questions</h2>
        </div>
        <details className={styles.card} name="faq">
          <summary className={styles.question}>
            <span>
              Can I enroll in multiple courses simultaneously at NexGen Digital
              Academy?
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              fill="none"
              viewBox="0 0 10 10"
            >
              <path
                fill="color(display-p3 0.5412 0.5843 0.6118)"
                d="M9.417 5.665h-4v4H4.083v-4h-4V4.332h4v-4h1.334v4h4z"
              ></path>
            </svg>
          </summary>
          <p className={styles.description}>
            Yes, you can enrol in multiple courses at NexGen Digital Academy,
            provided that you can manage the workload effectively. We recommend
            considering your schedule and the time commitment required for each
            course to ensure a balanced learning experience.
          </p>
        </details>
        <details className={styles.card} name="faq">
          <summary className={styles.question}>
            Can I enroll in multiple courses simultaneously at NexGen Digital
            Academy?
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              fill="none"
              viewBox="0 0 10 10"
            >
              <path
                fill="color(display-p3 0.5412 0.5843 0.6118)"
                d="M9.417 5.665h-4v4H4.083v-4h-4V4.332h4v-4h1.334v4h4z"
              ></path>
            </svg>
          </summary>
          <p className={styles.description}>
            Yes, you can enrol in multiple courses at NexGen Digital Academy,
            provided that you can manage the workload effectively. We recommend
            considering your schedule and the time commitment required for each
            course to ensure a balanced learning experience.
          </p>
        </details>
        <details className={styles.card} name="faq">
          <summary className={styles.question}>
            Can I enroll in multiple courses simultaneously at NexGen Digital
            Academy?
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              fill="none"
              viewBox="0 0 10 10"
            >
              <path
                fill="color(display-p3 0.5412 0.5843 0.6118)"
                d="M9.417 5.665h-4v4H4.083v-4h-4V4.332h4v-4h1.334v4h4z"
              ></path>
            </svg>
          </summary>
          <p className={styles.description}>
            Yes, you can enrol in multiple courses at NexGen Digital Academy,
            provided that you can manage the workload effectively. We recommend
            considering your schedule and the time commitment required for each
            course to ensure a balanced learning experience.
          </p>
        </details>
        <details className={styles.card} name="faq">
          <summary className={styles.question}>
            Can I enroll in multiple courses simultaneously at NexGen Digital
            Academy?
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              fill="none"
              viewBox="0 0 10 10"
            >
              <path
                fill="color(display-p3 0.5412 0.5843 0.6118)"
                d="M9.417 5.665h-4v4H4.083v-4h-4V4.332h4v-4h1.334v4h4z"
              ></path>
            </svg>
          </summary>
          <p className={styles.description}>
            Yes, you can enrol in multiple courses at NexGen Digital Academy,
            provided that you can manage the workload effectively. We recommend
            considering your schedule and the time commitment required for each
            course to ensure a balanced learning experience.
          </p>
        </details>
        <details className={styles.card} name="faq">
          <summary className={styles.question}>
            Can I enroll in multiple courses simultaneously at NexGen Digital
            Academy?
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="10"
              height="10"
              fill="none"
              viewBox="0 0 10 10"
            >
              <path
                fill="color(display-p3 0.5412 0.5843 0.6118)"
                d="M9.417 5.665h-4v4H4.083v-4h-4V4.332h4v-4h1.334v4h4z"
              ></path>
            </svg>
          </summary>
          <p className={styles.description}>
            Yes, you can enrol in multiple courses at NexGen Digital Academy,
            provided that you can manage the workload effectively. We recommend
            considering your schedule and the time commitment required for each
            course to ensure a balanced learning experience.
          </p>
        </details>
      </div>
    </section>
  );
}
