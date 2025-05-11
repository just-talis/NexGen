import styles from "./explore.module.scss";
import Button from "@/app/components/Button";
// import Image from "next/image";

export default function Explore() {
  return (
    <section className={styles.section}>
      <div className={styles.section_container}>
        <div>
          <h2 className={styles.header}>Explore Our Catalogue of Courses</h2>
          <p className={styles.p}>
            We meticulously plan your digital journey, then add a splash of
            studio-like creativity, making you soar and shine online.
          </p>
        </div>
        <div className={styles.btn}>
          <button>Product Design</button>
          <button>Backend Development</button>
          <button>Frontend Development</button>
          <button>Mobile App Development</button>
        </div>
        <div className={styles.card}>
          <div>
            <h3>Product Design</h3>
            <p>
              Master the principles of visual design, user research, and
              prototyping to create intuitive and aesthetically pleasing
              interfaces that users love.
            </p>
            <Button size="large" variant="secondary">
              Start Learning
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
