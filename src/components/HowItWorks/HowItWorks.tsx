import styles from './HowItWorks.module.css';

const steps = [
  {
    number: '01',
    title: 'Connect your tools',
    description: 'Link your existing stack in minutes. Lumina natively integrates with over 200 popular development and productivity tools.',
  },
  {
    number: '02',
    title: 'Set up your workspace',
    description: 'Configure projects, invite your team, and define workflows with our intuitive drag-and-drop interface—no coding required.',
  },
  {
    number: '03',
    title: 'Ship with confidence',
    description: 'Track progress in real-time, catch blockers early with AI insights, and celebrate wins together as a unified team.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>How it works</span>
          <h2 className={styles.heading}>Up and running in minutes</h2>
          <p className={styles.subheading}>
            Getting started with Lumina is effortless. Follow three simple steps to transform
            how your team works.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepLeft}>
                <div className={styles.numberWrap}>
                  <span className={styles.number}>{step.number}</span>
                </div>
                {index < steps.length - 1 && <div className={styles.connector} />}
              </div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
