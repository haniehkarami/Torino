"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <div className={styles.footerSection}>
          <h3>تورینو</h3>
          <ul>
            <li>
              <Link href="/about-us">درباره ما</Link>
            </li>
            <li>
              <Link href="/contact-us">تماس با ما</Link>
            </li>
            <li>
              <Link href="/why-Torino">چرا تورینو</Link>
            </li>
            <li>
              <Link href="/insurance">بیمه مسافرتی</Link>
            </li>
          </ul>
        </div>
        <div className={styles.footerSection}>
          <h3>خدمات مشتریان</h3>
          <ul>
            <li>
              <Link href="/online-support">پشتیبانی آنلاین</Link>
            </li>
            <li>
              <Link href="/purchase-guide">راهنمای خرید</Link>
            </li>
            <li>
              <Link href="/refund-guide">راهنمای استرداد</Link>
            </li>
            <li>
              <Link href="/faq">پرسش و پاسخ</Link>
            </li>
          </ul>
        </div>

        <div  dir="ltr" className={styles.footerSection}>
          <div className={styles.contactInfo}>   
            <img src="/images/logo.svg"    />
                     <p className={styles.phone}>تلفن پشتیبانی: ۰۲۱-۸۵۷۴</p>
          </div>
          
          <div className={styles.badges}>
      
            <div className={styles.badgeList}>
              <div className={styles.badgeItem}>
                <img src="/images/samandehi.svg" alt="ساماندهی" />
              </div>
              <div className={styles.badgeItem}>
                <img src="/images/aira.svg" alt="آیرا" />
              </div>
              <div className={styles.badgeItem}>
                <img src="/images/state-airline.svg" alt="ایرلاین" />
              </div>
              <div className={styles.badgeItem}>
                <img src="/images/ecunion.svg" alt="اتحادیه" />
              </div>
              <div className={styles.badgeItem}>
                <img src="/images/passenger.svg" alt="مسافر" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <p>کلیه حقوق این وب سایت متعلق به تورینو می باشد. © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

export default Footer;