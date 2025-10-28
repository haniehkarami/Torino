import styles from './Features.module.css'

function Features() {
  return (
    <div>
        

<section className={styles.threeFeatures}>
  <div className={styles.featuresDivider}></div>
  
  <div className={styles.featuresGrid}>
    <div className={styles.featureCard}>
      <div className={styles.imagesContainer}>
        <img 
          src="/images/Ticket-Discount.svg" 
          alt=" به صرفه ترین قسیمت"
          className={styles.mainImage}
        />
       
      </div>
      <div className={styles.textContent}>
        <h3 className={styles.featureTitle}> بصرفه ترین قیمت</h3>
        <p className={styles.featureDescription}>
        بصرفه ترین و ارزان ترین قیمت تور را از ما بخواهید.        </p>
      </div>
    </div>

    <div className={styles.featureCard}>
      <div className={styles.imagesContainer}>
        <img 
          src="/images/Message-37.svg" 
          alt=" پشتیبانی"
          className={styles.mainImage}
        />
      
      </div>
      <div className={styles.textContent}>
        <h3 className={styles.featureTitle}> پشتیبانی</h3>
        <p className={styles.featureDescription}>
        پشتیبانی و همراهی 24 ساعته در تمامی مراحل سفر شما.        </p>
      </div>
    </div>

    <div className={styles.featureCard}>
      <div className={styles.imagesContainer}>
        <img 
          src="/images/Heart.svg" 
          alt=" رضایت کاربران"
          className={styles.mainImage}
        />
      </div>
      <div className={styles.textContent}>
        <h3 className={styles.featureTitle}> رضایت کاربران</h3>
        <p className={styles.featureDescription}>
        رضایت بیش از 10هزار کاربر از تور های ما.         </p>
      </div>
    </div>
  </div>
</section>
    </div>
  )
}

export default Features