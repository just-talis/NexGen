"use client";

import styles from "./footer.module.scss";
import Image from "next/image";
import Button from "../Button";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className={styles.footer}>
      <div className={styles.footer_container}>
        <div className={styles.footer_top}>
          <div className={styles.footer_description}>
            <Image src="/logo.svg" alt="Logo" width={110} height={20} />
            <p>
              With NexGen Digital Academy, you have the tools, resources, and
              support needed to transform your digital aspirations into reality.
              Start your journey with us and unleash your digital potential
              today!
            </p>
          </div>
          <div className={styles.footer_links}>
            <div>
              <h4>Quick Navigation</h4>
              <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Contact</li>
                <li>Courses</li>
              </ul>
            </div>
            <div>
              <h4>Socials</h4>
              <ul>
                <li>Instagram</li>
                <li>LinkedIn</li>
                <li>Facebook</li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footer_newsletter}>
          <div>
            <h3>Subscribe to our newsletter</h3>
            <p>
              The stories you&apos;ll be talking about tomorrow —delivered
              straight to your inbox today
            </p>
            <div className={styles.footer_form}>
              <input type="email" placeholder="EMAIL ADDRESS" />
              <Button variant="secondary">Subscribe</Button>
            </div>
          </div>
          <button onClick={scrollToTop} className={styles.icon}>
            <Image src="/Arrow.svg" alt="Arrow" width={95} height={95} />
          </button>
        </div>
        <div className={styles.bottomSection}>
          <p>Copyright 2024 © Nexgen.</p>
          <div className={styles.legalLinks}>
            <span>Privacy Policy</span>
            <span>Terms & Conditions</span>
          </div>
        </div>
      </div>
    </section>
  );
}
