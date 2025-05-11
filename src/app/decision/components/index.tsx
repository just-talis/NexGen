import styles from "./decision.module.scss";
export default function Decision() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div className={styles.section_wrapper}>
          <h1>Make a life-changing decision today</h1>
          <div className={styles.section_btn}>
            <input type="name" placeholder="Name"></input>
            <input type="email" placeholder="Email Address" />
            <input type="number" placeholder="Phone Number"></input>
            <button>Enroll Now</button>
          </div>
        </div>
      </div>
    </section>
  );
}
