import styles from './BeforeAfter.module.css';
import Image from 'next/image';

export default function BeforeAfter() {
  return (
    <section className={styles.section}>
      <div className="container text-center">
        <span className="section-subtitle">Real Results</span>
        <h2 className="section-title">Before & After</h2>
        <div className={styles.imageContainer}>
          <Image 
            src="/before-after.png" 
            alt="Lip Blushing Results Before and After" 
            width={800} 
            height={500} 
            className={styles.image}
          />
        </div>
        <p className={styles.caption}>*Individual results may vary based on skin type and aftercare.</p>
      </div>
    </section>
  );
}
