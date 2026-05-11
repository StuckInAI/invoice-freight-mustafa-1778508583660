import { ArrowRight } from 'lucide-react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.glow} />
          <span className={styles.eyebrow}>Get started today</span>
          <h2 className={styles.heading}>
            Ready to supercharge<br />your team's workflow?
          </h2>
          <p className={styles.subheading}>
            Join over 10,000 teams already using Lumina to ship better products, faster.
            Start free—no credit card required.
          </p>
          <div className={styles.actions}>
            <a href="#pricing" className={styles.primaryBtn}>
              Start for free
              <ArrowRight size={18} />
            </a>
            <a href="#" className={styles.secondaryBtn}>
              Talk to sales
            </a>
          </div>
          <p className={styles.note}>14-day Pro trial included on all new accounts</p>
        </div>
      </div>
    </section>
  );
}
