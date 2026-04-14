import Hero from '@/components/Hero';
import BeforeAfter from '@/components/BeforeAfter';
import Benefits from '@/components/Benefits';
import Procedure from '@/components/Procedure';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import LeadForm from '@/components/LeadForm';
import StickyCTA from '@/components/StickyCTA';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <div className="container">
          <div className={styles.navContent}>
            <div className={styles.logo}>ELORA'S PMU</div>
            <div className={styles.navLinks}>
              <a href="#booking" className="btn btn-primary">Book Now</a>
            </div>
          </div>
        </div>
      </nav>

      <Hero />
      <BeforeAfter />
      <Benefits />
      <Procedure />
      <Pricing />
      <Testimonials />
      <LeadForm />
      
      <footer className={styles.footer}>
        <div className="container text-center">
          <div className={styles.footerLogo}>ELORA'S PMU</div>
          <p>© 2026 Elora's PMU & Korean Esthetics. All rights reserved.</p>
          <div className={styles.footerLinks}>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>

      <StickyCTA />
    </main>
  );
}
