import clsx from "clsx";

import { ReactNode } from "react";
import styles from "./button.module.scss";

type ButtonProp = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "normal" | "large";
};

export default function Button({
  children,
  variant = "primary",
  size = "normal",
}: ButtonProp) {
  return (
    <button
      className={clsx(styles.button, styles[`${variant}`], styles[`${size}`])}
    >
      {children}
    </button>
  );
}
