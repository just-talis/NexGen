import styles from "./plans.module.scss";

export default function Plans() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div>
          <h2 className={styles.header}>Our intake plans</h2>
        </div>
        <div className={styles.contentWrapper}>
          <div className={styles.cardsWrapper}>
            <div className={styles.card}>
              <div className={styles.session}>
                <h4>Session</h4>
                <span className={styles.session_number}>01</span>
                <div className={styles.session_title}>
                  <h3>January Intake</h3> <button>Ends in march</button>
                </div>
                <p className={styles.session_description}>
                  Experience hands-on learning with our January session. Dive
                  into digital skills every Saturday and Sunday, dedicating 1-2
                  hours per day. This comprehensive journey is tailored to fit
                  your schedule.
                </p>
              </div>
            </div>
            <div className={`${styles.card} ${styles.card_two}`}>
              <div className={styles.session}>
                <h4>Session</h4>{" "}
                <span className={styles.session_number}>02</span>
                <div className={styles.session_title}>
                  <h3>September Intake</h3> <button>Ends in November</button>
                </div>
                <p className={styles.session_description}>
                  Join us for another round of hands-on learning in September.
                  Like our January session, enjoy an immersive experience every
                  weekend, dedicating 1-2 hours per day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
