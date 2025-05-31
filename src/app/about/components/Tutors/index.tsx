import styles from "./tutors.module.scss";
import Image from "next/image";

export default function Tutor() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div>
          <h2 className={styles.header}>
            Learn from experienced mentors & tutors
          </h2>
          <p className={styles.p}>
            Gain knowledge and skills from Industry Experts
          </p>
        </div>
        <div className={styles.card}>
          <div className={styles.positions_image}>
            <Image
              src="/images/oyefeso.png"
              alt="Image"
              width={449}
              height={740}
            />
          </div>
          <div className={styles.positions}>
            <div className={styles.positions_item}>
              <div className={styles.positions_name}>
                <h6>Oyefeso Afolabi</h6>
                <p>Managing Director</p>
              </div>
              <div className={styles.icons}>
                <div className={styles.icon}>
                  <Image
                    src="/linkedin.svg"
                    alt="Icon"
                    width={19}
                    height={17}
                  />
                </div>
                <div className={styles.icon}>
                  <Image src="/insta.svg" alt="Icon" width={19} height={17} />
                </div>
                <div className={styles.icon}>
                  <Image src="/twitter.svg" alt="Icon" width={19} height={17} />
                </div>
              </div>
            </div>
            <div className={styles.positions_item}>
              <div className={styles.positions_name}>
                <h6>Oyefeso Afolabi</h6>
                <p>Managing Director</p>
              </div>

              <div className={styles.icons}>
                <div className={styles.icon}>
                  <Image
                    src="/linkedin.svg"
                    alt="Icon"
                    width={19}
                    height={17}
                  />
                </div>
                <div className={styles.icon}>
                  <Image src="/insta.svg" alt="Icon" width={19} height={17} />
                </div>
                <div className={styles.icon}>
                  <Image src="/twitter.svg" alt="Icon" width={19} height={17} />
                </div>
              </div>
            </div>
            <div className={styles.positions_item}>
              <div className={styles.positions_name}>
                <h6>Oyefeso Afolabi</h6>
                <p>Managing Director</p>
              </div>
              <div className={styles.icons}>
                <div className={styles.icon}>
                  <Image
                    src="/linkedin.svg"
                    alt="Icon"
                    width={19}
                    height={17}
                  />
                </div>
                <div className={styles.icon}>
                  <Image src="/insta.svg" alt="Icon" width={19} height={17} />
                </div>
                <div className={styles.icon}>
                  <Image src="/twitter.svg" alt="Icon" width={19} height={17} />
                </div>
              </div>
            </div>
            <div className={styles.positions_item}>
              <div className={styles.positions_name}>
                <h6>Oyefeso Afolabi</h6>
                <p>Managing Director</p>
              </div>
              <div className={styles.icons}>
                <div className={styles.icon}>
                  <Image
                    src="/linkedin.svg"
                    alt="Icon"
                    width={19}
                    height={17}
                  />
                </div>
                <div className={styles.icon}>
                  <Image src="/insta.svg" alt="Icon" width={19} height={17} />
                </div>
                <div className={styles.icon}>
                  <Image src="/twitter.svg" alt="Icon" width={19} height={17} />
                </div>
              </div>
            </div>
            <div className={styles.positions_item}>
              <div className={styles.positions_name}>
                <h6>Oyefeso Afolabi</h6>
                <p>Managing Director</p>
              </div>
              <div className={styles.icons}>
                <div className={styles.icon}>
                  <Image
                    src="/linkedin.svg"
                    alt="Icon"
                    width={19}
                    height={17}
                  />
                </div>
                <div className={styles.icon}>
                  <Image src="/insta.svg" alt="Icon" width={19} height={17} />
                </div>
                <div className={styles.icon}>
                  <Image src="/twitter.svg" alt="Icon" width={19} height={17} />
                </div>
              </div>
            </div>
            <div className={styles.positions_item}>
              <div className={styles.positions_name}>
                <h6>Oyefeso Afolabi</h6>
                <p>Managing Director</p>
              </div>
              <div className={styles.icons}>
                <div className={styles.icon}>
                  <Image
                    src="/linkedin.svg"
                    alt="Icon"
                    width={19}
                    height={17}
                  />
                </div>
                <div className={styles.icon}>
                  <Image src="/insta.svg" alt="Icon" width={19} height={17} />
                </div>
                <div className={styles.icon}>
                  <Image src="/twitter.svg" alt="Icon" width={19} height={17} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
