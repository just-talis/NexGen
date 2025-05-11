import styles from "./unique.module.scss";
import Image from "next/image";

export default function Unique() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div className={styles.contentWrapper}>
          <div className={styles.cardsWrapper}>
            <div className={styles.card}>
              <div className={styles.icon}>
                <Image
                  src="/mdi_user-check.svg"
                  alt="Icon"
                  width={26}
                  height={22}
                />
              </div>
              <h3 className={styles.cardTitle}>Beginner Friendly</h3>
              <p>
                We use simplified methods to ensure quick assimilation, enabling
                you to excel in any course of your choice, even with zero prior
                knowledge.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.icon}>
                <Image
                  src="/mdi_user-check.svg"
                  alt="Icon"
                  width={26}
                  height={22}
                />
              </div>
              <h3 className={styles.cardTitle}>Flexible Schedules</h3>
              <p>
                We offer courses multiple times a year, in terms of varying
                lengths — so you can balance school, career, and other life
                commitments.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.icon}>
                <Image
                  src="/mdi_user-check.svg"
                  alt="Icon"
                  width={26}
                  height={22}
                />
              </div>
              <h3 className={styles.cardTitle}>Part-Time Learning</h3>
              <p>
                Learning doesn&apos;t have to mean putting your life on hold.
                We&apos;ve designed our courses, certificates, and degrees to
                give you the flexibility to pace your studies to fit your
                schedule.
              </p>
            </div>
          </div>
          <Image
            className={styles.imageWrapper}
            src="/images/Unique2.png"
            alt="Unique"
            width={621}
            height={811}
          />
        </div>
      </div>
    </section>
  );
}
