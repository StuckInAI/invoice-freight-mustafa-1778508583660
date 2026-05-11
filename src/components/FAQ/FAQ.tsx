import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './FAQ.module.css';

const faqs = [
  {
    q: 'Is there a free plan?',
    a: 'Yes! Our Starter plan is completely free forever with up to 5 team members and 3 active projects. No credit card required to sign up.',
  },
  {
    q: 'Can I switch plans at any time?',
    a: 'Absolutely. You can upgrade or downgrade your plan at any time. Upgrades take effect immediately; downgrades take effect at the end of your current billing cycle.',
  },
  {
    q: 'What integrations does Lumina support?',
    a: 'Lumina natively integrates with 200+ tools including GitHub, GitLab, Bitbucket, Slack, Jira, Figma, Linear, Notion, AWS, Vercel, and many more. We also offer a REST API and webhooks for custom integrations.',
  },
  {
    q: 'How does Lumina handle data security?',
    a: 'Security is our top priority. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We are SOC 2 Type II certified and offer optional HIPAA compliance for Enterprise customers.',
  },
  {
    q: 'Is there an on-premise option?',
    a: 'Yes, on-premise deployment is available on our Enterprise plan. Contact our sales team to discuss your infrastructure requirements and we\'ll find the right solution for your organization.',
  },
  {
    q: 'What kind of support do you offer?',
    a: 'Starter users get access to our community forum and documentation. Pro users get priority email support with a 4-hour response SLA. Enterprise customers get a dedicated Customer Success Manager and 24/7 phone support.',
  },
];

type FAQItemProps = {
  q: string;
  a: string;
  index: number;
};

function FAQItem({ q, a, index }: FAQItemProps) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className={`${styles.item} ${open ? styles.open : ''}`}>
      <button
        className={styles.question}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span>{q}</span>
        <ChevronDown size={18} className={styles.chevron} />
      </button>
      {open && (
        <div className={styles.answer}>
          <p>{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.heading}>Frequently asked questions</h2>
          <p className={styles.subheading}>
            Have a question not listed here? Reach out to our support team anytime.
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
