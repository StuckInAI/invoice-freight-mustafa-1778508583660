import {
  Zap,
  GitBranch,
  Shield,
  BarChart3,
  Users,
  Puzzle,
} from 'lucide-react';
import styles from './Features.module.css';

const features = [
  {
    Icon: Zap,
    title: 'Lightning Fast',
    description: 'Deploy in seconds with our optimized build pipeline. No more waiting around for slow CI/CD processes.',
    color: '#f59e0b',
  },
  {
    Icon: GitBranch,
    title: 'Smart Workflows',
    description: 'Automate repetitive tasks with AI-powered workflows that adapt to your team\'s unique processes.',
    color: '#7c5cfc',
  },
  {
    Icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II compliant with end-to-end encryption, SSO, and granular access controls.',
    color: '#22c55e',
  },
  {
    Icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Get deep insights into your team\'s performance with real-time dashboards and custom reports.',
    color: '#00d4ff',
  },
  {
    Icon: Users,
    title: 'Real-time Collaboration',
    description: 'Work together seamlessly with live cursors, comments, and instant sync across all devices.',
    color: '#ec4899',
  },
  {
    Icon: Puzzle,
    title: '200+ Integrations',
    description: 'Connect with your existing tools—Slack, GitHub, Figma, Jira, and hundreds more out of the box.',
    color: '#f97316',
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Features</span>
          <h2 className={styles.heading}>Everything your team needs</h2>
          <p className={styles.subheading}>
            Lumina brings together all the tools your team needs to move fast and stay aligned,
            without the overhead of juggling a dozen different apps.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map(({ Icon, title, description, color }) => (
            <div key={title} className={styles.card}>
              <div className={styles.iconWrap} style={{ '--icon-color': color } as React.CSSProperties}>
                <Icon size={22} />
              </div>
              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardDesc}>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
