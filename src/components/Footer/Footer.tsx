import { Zap } from 'lucide-react';
import styles from './Footer.module.css';

const footerLinks = [
  {
    title: 'Product',
    links: ['Features', 'Integrations', 'Changelog', 'Roadmap', 'Pricing'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  },
  {
    title: 'Resources',
    links: ['Documentation', 'API Reference', 'Status', 'Community', 'Support'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Security'],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <Zap size={20} className={styles.logoIcon} />
              <span>Lumina</span>
            </a>
            <p className={styles.tagline}>
              The all-in-one platform for teams that want to move fast without breaking things.
            </p>
            <div className={styles.social}>
              {['X', 'LinkedIn', 'GitHub', 'Discord'].map((s) => (
                <a key={s} href="#" className={styles.socialLink}>{s}</a>
              ))}
            </div>
          </div>

          <div className={styles.links}>
            {footerLinks.map((col) => (
              <div key={col.title} className={styles.col}>
                <span className={styles.colTitle}>{col.title}</span>
                {col.links.map((link) => (
                  <a key={link} href="#" className={styles.link}>{link}</a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} Lumina, Inc. All rights reserved.</p>
          <p className={styles.made}>Made with ♥ for builders worldwide</p>
        </div>
      </div>
    </footer>
  );
}
