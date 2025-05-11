import styles from "./mission.module.scss";
import Image from "next/image";

export default function Mission() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div className={styles.contentWrapper}>
          <Image
            className={styles.imageWrapper}
            src="/images/Vision.png"
            alt="Vision"
            width={1215}
            height={488}
          />
          <div className={styles.cardsWrapper}>
            <div className={styles.card}>
              <h3 className={styles.card_title}>Our Mission</h3>
              <p className={styles.card_descr}>
                NexGen Digital Academy endeavours to bridge the gap between
                learners and the tech industry by offering in-demand courses
                tailored to their needs.
                <span>
                  We empower students with the resources to adapt and lead in
                  the ever-evolving tech world, making a lasting impact.{" "}
                </span>
              </p>

              <span className={styles.bold}>
                Join us on this journey towards professional growth and
                transformation.
              </span>
            </div>
            <div className={styles.card_two}>
              <h3 className={styles.card_title}>Our Vision</h3>
              <p className={styles.card_descr}>
                We aspire to be Africa&apos;s leading EdTech company, nurturing
                tech trailblazers who make an indelible impact in the
                ever-evolving world of technology.
                <span>
                  Our vision is to be a beacon of innovation in tech education,
                  leading the charge and empowering learners to become digital
                  pioneers. We cultivate skills in a supportive environment
                  where dreams become realities.
                </span>
              </p>

              <span className={styles.bold}>
                Join us to shape the future of technology together!
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
