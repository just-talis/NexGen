import styles from "./nav.module.scss";
import Image from "next/image";
import Button from "../Button";
import Link from "next/link";

export default function Nav() {
  return (
    <nav className={styles.nav}>
      <div className={styles.nav_container}>
        <Link href={"/"}>
          <Image src="/logo.svg" alt="Logo" width={110} height={20} />
        </Link>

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
        <Button className={styles.courses}>
          {" "}
          <Link href={"/courses"}>View Courses</Link>
        </Button>
        <button className={styles.ham}>
          <Image src="/ham.svg" alt="ham" width={30} height={25} />
        </button>
      </div>
    </nav>
  );
}
