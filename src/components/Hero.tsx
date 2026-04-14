import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className="section-subtitle">Experience Excellence</span>
          <h1 className={styles.title}>
            Premium Lip Blushing <br /> 
            <span className={styles.highlight}>in Delhi</span>
          </h1>
          <p className={styles.description}>
            Enhance your natural beauty with the finest Korean Lip Blushing techniques. 
            Semi-permanent tinting for soft, blush-toned lips that look perfect 24/7.
          </p>
          <div className={styles.ctaGroup}>
            <a href="#booking" className="btn btn-primary">Book Your Session</a>
            <a href="https://wa.me/919999999999" className="btn btn-accent">WhatsApp Us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
