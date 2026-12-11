import { siteConfig } from "@/data/site";
import styles from "./PromoBlock.module.css";

export function PromoBlock() {
  return (
    <section className="section">
      <div className={`container ${styles.panel}`}>
        <h2>Exclusive Kakobuy Compensation Pack</h2>
        <p>
          Sign up with invite code{" "}
          <a href={siteConfig.inviteUrl} target="_blank" rel="noreferrer">
            <strong>{siteConfig.inviteCode}</strong>
          </a>{" "}
          (or open{" "}
          <a href={siteConfig.inviteUrl} target="_blank" rel="noreferrer">
            this invite link
          </a>
          ). Then use code <strong>{siteConfig.promoCode}</strong> to unlock your special care
          package:
        </p>
        <ul>
          <li>1 x 20% OFF Shipping Voucher (No Minimum Spend)</li>
          <li>1 x ¥50 Shipping Voucher (No Minimum Spend)</li>
          <li>1 x ¥30 Shipping Voucher (No Minimum Spend)</li>
        </ul>
        <a
          className={styles.cta}
          href={siteConfig.inviteUrl}
          target="_blank"
          rel="noreferrer"
        >
          Register with invite {siteConfig.inviteCode}
        </a>
      </div>
    </section>
  );
}
