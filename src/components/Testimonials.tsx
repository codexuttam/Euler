import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Regular Client",
    text: "I was nervous about semi-permanent makeup, but the team at Elora made me feel so comfortable. My lips look incredibly natural and the color is perfect!",
    rating: 5
  },
  {
    name: "Anjali Gupta",
    role: "Modern Professional",
    text: "Saves me so much time in the morning! No more lipstick smudges during coffee breaks. Highly recommend their Korean technique.",
    rating: 5
  },
  {
    name: "Sneha Kapoor",
    role: "Content Creator",
    text: "The best lip blushing in Delhi, hands down. The healing was quick and the color payoff is gorgeous. I get so many compliments!",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className="text-center">
          <span className="section-subtitle">Client Love</span>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>
        
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.rating}>
                {[...Array(t.rating)].map((_, index) => (
                  <span key={index}>⭐</span>
                ))}
              </div>
              <p className={styles.text}>"{t.text}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.name.charAt(0)}</div>
                <div>
                  <h4 className={styles.name}>{t.name}</h4>
                  <p className={styles.role}>{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
