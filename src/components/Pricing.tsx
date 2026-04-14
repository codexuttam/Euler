import styles from './Pricing.module.css';

export default function Pricing() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="text-center">
          <span className="section-subtitle">Investment</span>
          <h2 className="section-title">Investment in Your Beauty</h2>
          <p className={styles.description}>Transparent pricing for premium Korean lip blushing services.</p>
        </div>
        
        <div className={styles.flex}>
          <div className={styles.pricingCard}>
            <div className={styles.tag}>Most Popular</div>
            <h3>Premium Lip Blushing</h3>
            <div className={styles.price}>
              <span className={styles.currency}>₹</span>
              <span className={styles.amount}>14,999</span>
              <span className={styles.starting}>starting from</span>
            </div>
            
            <ul className={styles.features}>
              <li>Full Lip Blushing Treatment</li>
              <li>Custom Pigment Blending</li>
              <li>Detailed Aftercare Kit</li>
              <li>Post-treatment support</li>
            </ul>
            
            <a href="#booking" className="btn btn-primary" style={{ marginTop: '2rem' }}>Book Now</a>
          </div>
        </div>
      </div>
    </section>
  );
}
