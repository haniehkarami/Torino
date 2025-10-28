import Link from "next/link";
import styles from "./ContactPromo.module.css";

function ContactPromo() {
  return (
    <section className={styles.contactPromo}>
      <div className={styles.contactRight}>
        <img
          src="/images/man-talking-phone-icon.svg"
          alt="خرید تلفنی تور"
          className={styles.promoImage}
        />
        <div className={styles.promoText}>
          <h3 className={styles.promoTitle}>
            خرید تلفنی از <span className={styles.torinoText}>تورینو</span>
          </h3>
          <p className={styles.promoSubtitle}>به هر کجا می‌خواهید بروید!</p>
        </div>
      </div>

      <div className={styles.contactLeft}>
        <div className={styles.phoneContainer}>
          <div className={styles.phoneIcon}>
            <span className={styles.phoneNumber}>۰۲۱-۱۲۳۴۵۶۷۸</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 15.5c-1.2 0-2.4-.2-3.6-.6h-.1l-2.2 2.2c-2.8-1.4-5.1-3.8-6.6-6.6l2.2-2.2c.2-.3.2-.7.1-1-.4-1.2-.6-2.4-.6-3.6 0-.5-.5-1-1-1H4c-.5 0-1 .5-1 1 0 9.4 7.6 17 17 17 .5 0 1-.5 1-1v-3.5c0-.5-.5-1-1-1z" />
            </svg>
          </div>
        </div>
        <button className={styles.infoButton}>
          اطلاعات بیشتر
        </button>
      </div>
    </section>
  );
}

export default ContactPromo;
