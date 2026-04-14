"use client";
import React, { useState } from 'react';
import styles from './LeadForm.module.css';

export default function LeadForm() {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('Thank you! We will contact you soon.');
  };

  return (
    <section id="booking" className={styles.formSection}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.info}>
            <span className="section-subtitle">Book Appointment</span>
            <h2 className="section-title">Ready for Your <br/>Dream Lips?</h2>
            <p>Leave your details and our esthetician will get in touch with you to schedule a consultation.</p>
            
            <ul className={styles.benefits}>
              <li>✓ Personalized lip mapping</li>
              <li>✓ Authentic Korean pigments</li>
              <li>✓ Painless procedure</li>
            </ul>
          </div>
          
          <div className={styles.formWrapper}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" name="name" placeholder="John Doe" required />
              </div>
              
              <div className={styles.inputGroup}>
                <label htmlFor="phone">Phone Number</label>
                <input type="tel" id="phone" name="phone" placeholder="+91 99999 99999" required />
              </div>
              
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                Claim Free Consultation
              </button>
              
              {status && <p className={styles.status}>{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
