import styles from './ServerError.module.css';

function ServerError() {
  return (
 
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSection}>
            <h1 className={styles.title}>اتصال با سرور برقرار نیست!</h1>
            <p className={styles.message}>لطفا بعدا دوباره امتحان کنید.</p>
          </div>
          <div className={styles.imageSection}>
            <img 
              src="/images/Error-Lamp-Robot.svg" 
              alt="اتصال با سرور برقرار نیست"
              className={styles.image}
            />
          </div>
        </div>
      </div>
 
  );
}

export default ServerError;