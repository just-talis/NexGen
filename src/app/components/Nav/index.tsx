"use client";
import styles from "./nav.module.scss";
import Image from "next/image";
import Button from "../Button";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function Nav() {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    console.log(pathname);

    setShowMobileNav(false);
  }, [pathname]);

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
        <button onClick={() => setShowMobileNav(true)} className={styles.ham}>
          <Image src="/ham.svg" alt="ham" width={30} height={25} />
        </button>
      </div>

      <div
        className={clsx(styles.mobile_nav, { [styles.show]: showMobileNav })}
      >
        <button
          onClick={() => setShowMobileNav(false)}
          className={styles.mobile_nav_X}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="10"
            height="10"
            fill="none"
            viewBox="0 0 10 10"
          >
            <path
              fill="color(display-p3 0.5412 0.5843 0.6118)"
              d="M9.417 5.665h-4v4H4.083v-4h-4V4.332h4v-4h1.334v4h4z"
            ></path>
          </svg>
        </button>
        <ul>
          <li>
            <Link
              className={clsx({ [styles.highlight]: pathname == "/courses" })}
              href={"/courses"}
            >
              Courses
            </Link>
          </li>
          <li>
            <Link
              className={clsx({ [styles.highlight]: pathname == "/about" })}
              href={"/about"}
            >
              About
            </Link>
          </li>
          <li>Articles</li>
          <li>
            <Link
              className={clsx({ [styles.highlight]: pathname == "/contact" })}
              href={"/contact"}
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
