import styles from './Testimonials.module.css';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'NovaTech',
    initials: 'SC',
    color: '#7c5cfc',
    quote: 'Lumina cut our release cycle in half. The workflow automation alone saved our team 10+ hours per week. I can\'t imagine going back.',
  },
  {
    name: 'Marcus Williams',
    role: 'Engineering Manager',
    company: 'Stackify',
    initials: 'MW',
    color: '#00d4ff',
    quote: 'The real-time collaboration features are unmatched. Our distributed team across 4 time zones finally feels like we\'re in the same room.',
  },
  {
    name: 'Priya Patel',
    role: 'Product Lead',
    company: 'Vortex Labs',
    initials: 'PP',
    color: '#ec4899',
    quote: 'Setup took 20 minutes and it integrated seamlessly with everything we already use. The analytics dashboard gives us insights we never had before.',
  },
  {
    name: 'James O\'Brien',
    role: 'DevOps Lead',
    company: 'Axiom Cloud',
    initials: 'JO',
    color: '#22c55e',
    quote: 'Enterprise-grade security without the enterprise headaches. The SOC 2 compliance was a key requirement for us and Lumina delivered.',
  },
  {
    name: 'Elena Vasquez',
    role: 'CEO',
    company: 'Launchpad HQ',
    initials: 'EV',
    color: '#f59e0b',
    quote: 'We evaluated 8 platforms and Lumina won hands down. It\'s the only tool our entire company—from design to engineering to ops—actually loves using.',
  },
  {
    name: 'David Park',
    role: 'Staff Engineer',
    company: 'Meridian',
    initials: 'DP',
    color: '#f97316',
    quote: 'The AI-powered insights flagged a critical bottleneck in our pipeline that we\'d been ignoring for months. Paid for itself in week one.',
  },
];

function StarRow() {
  return (
    <div className={styles.stars}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.heading}>Loved by teams worldwide</h2>
          <p className={styles.subheading}>
            Don't just take our word for it—here's what engineering and product leaders say about Lumina.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t) => (
            <div key={t.name} className={styles.card}>
              <StarRow />
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: `${t.color}22`, color: t.color, border: `1px solid ${t.color}44` }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role} · {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
