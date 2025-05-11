import Alumni from "./components/Alumni";
import Questions from "./components/Questions";
import Footer from "./components/Footer";
import Button from "./components/Button";
import Courses from "./components/Courses";
import Mentor from "./components/Mentor";
import NexUnique from "./components/NexUnique";
import styles from "./page.module.scss";
import Image from "next/image";

export default function Page() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <h1>
          Committed to Nurturing the <span>Next Generation</span> of Tech
          Trailblazers
        </h1>
        <p>
          Our flexible, in-demand tech courses are tailored for you to learn and
          advance valuable skills at your convenience.
        </p>
        <Button size="large" variant="secondary">
          Start Learning
        </Button>
        <div className={styles.marquee}>
          <div className={styles.marquee_container}>
            <div>
              <Image
                src="/images/Frame3.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame1.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame5.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame2.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame4.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame3.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame1.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame5.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame2.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
            <div>
              <Image
                src="/images/Frame4.png"
                layout="fill"
                objectFit="contain"
                alt="Image"
              />
            </div>
          </div>
        </div>
      </div>
      <NexUnique />
      <Courses />
      <Mentor />
      <Alumni />
      <Questions />
    </main>
  );
}
