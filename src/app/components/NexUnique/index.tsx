import styles from "./nexUnique.module.scss";
import Image from "next/image";

export default function NexUnique() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div>
          <h2 className={styles.header}>What makes Nex unique?</h2>
          <p className={styles.description}>
            At NexGen, your ability to create your own unique learning
            experience is very important to us, that&apos;s why we give our
            learners access to courses tailored to cater to their specific needs
            with real-time applicable learning outcomes that can aid
            professional development in their careers.
          </p>
        </div>
        <div className={styles.contentWrapper}>
          <Image
            className={styles.imageWrapper}
            src="/images/Unique.png"
            alt="Unique"
            width={600}
            height={779}
          />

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
              <h3 className={styles.cardTitle}>Expert Educators</h3>
              <p>
                Gain invaluable insights and expertise through direct guidance
                from industry-leading professionals who bring real-world
                experience and cutting-edge knowledge to the classroom.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.icon}>
                <Image src="/mdi_idea.svg" alt="Icon" width={26} height={22} />
              </div>
              <h3 className={styles.cardTitle}>Comprehensive Training</h3>
              <p>
                Participate in extensive, hands-on training programs and receive
                personalized mentorship tailored to your individual learning
                needs and career goals.
              </p>
            </div>
            <div className={styles.card}>
              <div className={styles.icon}>
                <Image
                  src="/people-team-add.svg"
                  alt="Icon"
                  width={26}
                  height={22}
                />
              </div>
              <h3 className={styles.cardTitle}>Collaborative Community</h3>
              <p>
                Become part of a vibrant community of like-minded tech
                enthusiasts and collaborate on real-world projects to apply your
                valuable skills.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
