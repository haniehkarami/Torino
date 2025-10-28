import styles from './HeroBanner.module.css';

function HeroBanner() {
  return (
    <section className={styles.heroBanner}>
      <img 
        src="/images/banner.svg" 
        alt="تورینو - بهترین تورهای داخلی و خارجی"
        className={styles.heroImage}
        loading="eager"
      />
      <div className={styles.heroGradient}></div>
      <div className={styles.heroOverlay}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            تجربه‌ای <span className={styles.heroHighlight}>فراموش‌نشدنی</span> با تورینو
          </h1>
          <p className={styles.heroSubtitle}>
            کشف دنیا با بهترین تورهای گردشگری
          </p>
          <div className={styles.statsContainer}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>۵۰+</div>
              <div className={styles.statLabel}>تور فعال</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>۹۸%</div>
              <div className={styles.statLabel}>رضایت مشتریان</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>۲۴/۷</div>
              <div className={styles.statLabel}>پشتیبانی</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;