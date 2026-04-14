import styles from './StickyCTA.module.css';

export default function StickyCTA() {
  return (
    <div className={styles.stickyWrapper}>
      <div className={styles.ctaGrid}>
        <a href="https://wa.me/919999999999" className={`${styles.ctaLink} ${styles.whatsapp}`}>
          <span>WhatsApp</span>
        </a>
        <a href="#booking" className={`${styles.ctaLink} ${styles.book}`}>
          <span>Book Now</span>
        </a>
        <a href="tel:+919999999999" className={`${styles.ctaLink} ${styles.call}`}>
          <span>Call Us</span>
        </a>
      </div>
    </div>
  );
}
