import styles from "../contact/page.module.scss";
import Button from "../components/Button";
import Image from "next/image";

export default function Page() {
  return (
    <main className={styles.page}>
      <div className={styles.contact}>
        <div className={styles.contact_section}>
          <div>
            <h2>
              Hi, <span>Nex</span> here!
            </h2>
            <span className={styles.contact_subtitle}>
              Send us a quick message!
            </span>
          </div>

          <div className={styles.contact_form}>
            <input type="email" placeholder="Email Address" />
            <textarea rows={10} placeholder="Quick Message" />
            <Button variant="secondary">Send a messsage</Button>
          </div>
        </div>
        <div className={styles.contact_side}>
          <div className={styles.infoBox}>
            <h5>CONTACT</h5>
            <div className={styles.infoBox_item}>
              {" "}
              <Image
                src="/location.svg"
                alt="location"
                width={20}
                height={26}
              />
              <span>
                24 Adeola Odeku Street, Victoria Island, Lagos, Nigeria
              </span>
            </div>
            <div className={styles.infoBox_item}>
              {" "}
              <Image src="/phone.svg" alt="phone" width={20} height={20} />{" "}
              <span className={styles.phone}>
                <span>+234</span> 705 6505 654
              </span>
            </div>

            <div className={styles.infoBox_item}>
              {" "}
              <Image
                src="/message.svg"
                alt="message"
                width={20}
                height={15}
              />{" "}
              <span>info@nexgen.com</span>
            </div>
          </div>
          <div className={styles.icons}>
            <div className={styles.icon}>
              <Image src="/linkedin.svg" alt="Icon" width={19} height={17} />
            </div>
            <div className={styles.icon}>
              <Image src="/linkedin.svg" alt="Icon" width={19} height={17} />
            </div>
            <div className={styles.icon}>
              <Image src="/linkedin.svg" alt="Icon" width={19} height={17} />
            </div>
            <div className={styles.icon}>
              <Image src="/linkedin.svg" alt="Icon" width={19} height={17} />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
