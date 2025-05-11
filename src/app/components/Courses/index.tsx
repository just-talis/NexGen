import styles from "./courses.module.scss";
import Image from "next/image";

export default function Courses() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div>
          <h2 className={styles.header}>What courses are you intrested in?</h2>
          <p className={styles.p}>Select the course to view more</p>
        </div>
        <div className={styles.cardsWrapper}>
          <div className={styles.card}>
            <div className={styles.image}>
              <Image
                src="/images/uiux.png"
                alt="Image"
                width={258}
                height={196}
              />
            </div>
            <h3 className={styles.cardTitle}>UI/UX Design</h3>
            <p>
              Master the principles of visual design, user research, and
              prototyping to create intuitive and aesthetically pleasing
              interfaces that users love.
            </p>
            <div className={styles.pills}>
              <span>Design</span>
              <span>Visuals</span>
              <span>Typography</span>
              <span>
                <Image src="/Plus.svg" alt="Icon" width={9} height={9} />
              </span>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.image}>
              <Image
                src="/images/frontend.png"
                alt="Image"
                width={258}
                height={196}
              />
            </div>
            <h3 className={styles.cardTitle}>Front-End Development</h3>
            <p>
              Master HTML, CSS, JavaScript, and modern frameworks to build
              responsive websites that deliver exceptional user experiences.
            </p>
            <div className={styles.pills}>
              <span>Design</span>
              <span>Visuals</span>
              <span>Typography</span>
              <span>
                <Image src="/Plus.svg" alt="Icon" width={9} height={9} />
              </span>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.image}>
              <Image
                src="/images/backend.png"
                alt="Image"
                width={258}
                height={196}
              />
            </div>
            <h3 className={styles.cardTitle}>Back-End Development</h3>
            <p>
              Learn to implement robust server-side apps, manage databases,
              ensure seamless integration & performance for scalable and secure
              web services..
            </p>
            <div className={styles.pills}>
              <span>Design</span>
              <span>Visuals</span>
              <span>Typography</span>
              <span>
                <Image src="/Plus.svg" alt="Icon" width={9} height={9} />
              </span>
            </div>
          </div>
          <div className={styles.card}>
            <div className={styles.image}>
              <Image
                src="/images/mobile.png"
                alt="Image"
                width={258}
                height={196}
              />
            </div>
            <h3 className={styles.cardTitle}>Mobile App Development</h3>
            <p>
              Gain proficiency in iOS and Android development, understand mobile
              UX/UI principles, and build innovative, user-friendly mobile
              applications.
            </p>
            <div className={styles.pills}>
              <span>Design</span>
              <span>Visuals</span>
              <span>Typography</span>
              <span>
                <Image src="/Plus.svg" alt="Icon" width={9} height={9} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
