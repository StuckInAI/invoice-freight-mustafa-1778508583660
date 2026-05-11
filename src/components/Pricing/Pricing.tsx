import { Check } from 'lucide-react';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for small teams and side projects getting started.',
    features: [
      'Up to 5 team members',
      '3 active projects',
      '5 GB storage',
      'Basic analytics',
      'Community support',
      'Public integrations',
    ],
    cta: 'Get started free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per seat / month',
    description: 'For growing teams that need more power, speed, and collaboration.',
    features: [
      'Unlimited team members',
      'Unlimited projects',
      '100 GB storage',
      'Advanced analytics',
      'Priority support',
      '200+ integrations',
      'AI-powered insights',
      'Custom workflows',
    ],
    cta: 'Start Pro trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'annual billing',
    description: 'For large organizations that need security, compliance, and control.',
    features: [
      'Everything in Pro',
      'SSO / SAML',
      'SOC 2 & HIPAA compliance',
      'Dedicated success manager',
      '99.99% SLA uptime',
      'On-premise option',
      'Custom contracts',
      'Audit logs',
    ],
    cta: 'Contact sales',
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Pricing</span>
          <h2 className={styles.heading}>Simple, transparent pricing</h2>
          <p className={styles.subheading}>
            No hidden fees. No surprise charges. Pick a plan that fits your team and scale as you grow.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`${styles.card} ${plan.highlighted ? styles.highlighted : ''}`}
            >
              {plan.highlighted && (
                <div className={styles.popularBadge}>Most popular</div>
              )}
              <div className={styles.planName}>{plan.name}</div>
              <div className={styles.priceRow}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </div>
              <p className={styles.description}>{plan.description}</p>
              <a
                href="#"
                className={plan.highlighted ? styles.ctaPrimary : styles.ctaSecondary}
              >
                {plan.cta}
              </a>
              <ul className={styles.featureList}>
                {plan.features.map((f) => (
                  <li key={f} className={styles.featureItem}>
                    <Check size={15} className={styles.checkIcon} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
