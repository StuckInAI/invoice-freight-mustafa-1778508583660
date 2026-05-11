import { ArrowRight, Play } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className={styles.container}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          <span>Now in public beta — join 10,000+ teams</span>
        </div>

        <h1 className={styles.heading}>
          Build faster.<br />
          <span className={styles.gradient}>Ship smarter.</span><br />
          Grow together.
        </h1>

        <p className={styles.subheading}>
          Lumina is the all-in-one collaborative platform that supercharges your team's productivity—
          from ideation to deployment, all in one seamless workflow.
        </p>

        <div className={styles.actions}>
          <a href="#pricing" className={styles.primaryBtn}>
            Start for free
            <ArrowRight size={18} />
          </a>
          <button className={styles.secondaryBtn}>
            <span className={styles.playIcon}><Play size={14} fill="currentColor" /></span>
            Watch demo
          </button>
        </div>

        <p className={styles.footnote}>No credit card required · Cancel anytime · SOC 2 compliant</p>

        <div className={styles.dashboardWrapper}>
          <div className={styles.dashboardGlow} />
          <div className={styles.dashboard}>
            <div className={styles.dashboardHeader}>
              <div className={styles.dots}>
                <span className={styles.dot} style={{ background: '#ef4444' }} />
                <span className={styles.dot} style={{ background: '#f59e0b' }} />
                <span className={styles.dot} style={{ background: '#22c55e' }} />
              </div>
              <span className={styles.dashboardTitle}>Lumina Dashboard</span>
            </div>
            <div className={styles.dashboardBody}>
              <div className={styles.sidebar}>
                {['Overview', 'Projects', 'Team', 'Analytics', 'Settings'].map((item) => (
                  <div key={item} className={styles.sidebarItem}>
                    <div className={styles.sidebarDot} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className={styles.content}>
                <div className={styles.statsRow}>
                  {[{ v: '248', l: 'Active Tasks' }, { v: '94%', l: 'On Track' }, { v: '12', l: 'Sprints' }].map((s) => (
                    <div key={s.l} className={styles.statCard}>
                      <span className={styles.statValue}>{s.v}</span>
                      <span className={styles.statLabel}>{s.l}</span>
                    </div>
                  ))}
                </div>
                <div className={styles.chartArea}>
                  <div className={styles.chartBars}>
                    {[65, 82, 58, 91, 74, 88, 95, 70, 85, 78, 92, 68].map((h, i) => (
                      <div
                        key={i}
                        className={styles.chartBar}
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
