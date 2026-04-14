import styles from './Benefits.module.css';

const benefits = [
  {
    title: "Natural Tint",
    description: "Achieve a soft, healthy lip color that enhances your face without needing lipstick.",
    icon: "✨"
  },
  {
    title: "Defined Shape",
    description: "Define your lip borders and correct minor asymmetries for a fuller look.",
    icon: "📐"
  },
  {
    title: "Saves Time",
    description: "Wake up with perfect lips every day. Smudge-proof and long-lasting.",
    icon: "⏰"
  },
  {
    title: "Custom Shades",
    description: "We mix pigments based on your skin tone and personal preference.",
    icon: "🎨"
  }
];

export default function Benefits() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="text-center">
          <span className="section-subtitle">Why Choose Us</span>
          <h2 className="section-title">The Benefits of Lip Blushing</h2>
        </div>
        
        <div className={styles.grid}>
          {benefits.map((benefit, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
