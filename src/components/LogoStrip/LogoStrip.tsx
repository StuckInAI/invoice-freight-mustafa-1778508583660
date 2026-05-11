import styles from './LogoStrip.module.css';

const logos = [
  'Vercel', 'Linear', 'Notion', 'Figma', 'GitHub', 'Stripe', 'AWS', 'Slack',
];

export default function LogoStrip() {
  return (
    <section className={styles.section}>
      <p className={styles.label}>Trusted by teams at world-class companies</p>
      <div className={styles.track}>
        <div className={styles.logos}>
          {[...logos, ...logos].map((name, i) => (
            <div key={i} className={styles.logo}>
              <span className={styles.logoText}>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
