"use client";

import Link from "next/link";

import styles from "./Header.module.css";
import AuthButton from "./AuthButton";

function Header() {
  return (
    <header className={styles.container}>
      <div className={styles.logo}>
        <Link href="/">
          <img src="/images/logo.svg" alt="torino" />
        </Link>
      </div>

      <nav className={styles.menu}>
        <ul>
          <li>
            <Link href="/">صفحه اصلی</Link>
          </li>
          <li>
            <Link href="/online-guide">خدمات گردشگری</Link>
          </li>
          <li>
            <Link href="/about-us"> درباره ما</Link>
          </li>
          <li>
            <Link href="/contact-us">تماس با ما</Link>
          </li>
        </ul>
      </nav>

      <AuthButton />
    </header>
  );
}

export default Header;
