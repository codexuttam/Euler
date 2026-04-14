import styles from './Procedure.module.css';

const steps = [
  {
    number: "01",
    title: "Consultation",
    text: "We discuss your desired color, shape, and overall look while analyzing your skin type."
  },
  {
    number: "02",
    title: "Lip Mapping",
    text: "Precise drawing of the lip border and shape to ensure perfect symmetry and balance."
  },
  {
    number: "03",
    title: "Color Selection",
    text: "Custom blending of premium Korean pigments to match your preference and skin undertone."
  },
  {
    number: "04",
    title: "Procedure",
    text: "Gentle application of pigment using specialized tools, focusing on comfort and precision."
  }
];

export default function Procedure() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="text-center">
          <span className="section-subtitle">The Journey</span>
          <h2 className="section-title">Our Procedure Steps</h2>
        </div>
        
        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div key={index} className={styles.step}>
              <div className={styles.number}>{step.number}</div>
              <div className={styles.line}></div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
