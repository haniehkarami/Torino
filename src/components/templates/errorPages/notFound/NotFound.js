import Link from 'next/link';
import styles from './NotFound.module.css';

function NotFound() {
  return (
    
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSection}>
            <h1 className={styles.title}>صفحه مورد نظر یافت نشد!</h1>
            <Link href="/" className={styles.homeButton}>
              بازگشت به صفحه اصلی
            </Link>
          </div>
          <div className={styles.imageSection}>
            <img 
              src="/images/Error-TV.svg" 
              alt="صفحه مورد نظر یافت نشد"
              className={styles.image}
            />
          </div>
        </div>
      </div>
    
  );
}

export default NotFound;