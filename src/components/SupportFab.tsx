import { siteConfig } from "@/data/site";
import styles from "./SupportFab.module.css";

export function SupportFab() {
  const external = siteConfig.supportUrl.startsWith("http");

  return (
    <a
      className={styles.fab}
      href={siteConfig.supportUrl}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      Quality Shipping Support
    </a>
  );
}
