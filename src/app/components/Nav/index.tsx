import styles from "./nav.module.scss";
import Image from "next/image";
import Button from "../Button";
import Link from "next/link";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.nav_container}>
        <Image src="/logo.svg" alt="Logo" width={110} height={20} />
        <ul>
          <li>
            <Link href={"/courses"}>Courses</Link>
          </li>
          <li>
            <Link href={"/about"}>About</Link>
          </li>
          <li>Articles</li>
          <li>
            <Link href={"/contact"}>Contact Us</Link>
          </li>
        </ul>
        <Button>
          {" "}
          <Link href={"/courses"}>View Courses</Link>
        </Button>
      </div>
    </nav>
  );
}
