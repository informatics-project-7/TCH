import styles from './Header.module.css';
import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className={styles.header}>
      <Link to="/" className={styles.link}>
        <div className={styles.logoContainer}>
          <h1 className={styles.logo}>ИННОХАКАТОН ТРЁХ СТОЛИЦ</h1>
          <div className={styles.divider}></div>
          <img src="/10years.png" alt="10 лет Лицею Иннополис" className={styles.smallLogo} />
          <div className={styles.divider}></div>
          <img src="/Main_logo_white.svg" alt="Иннохакатон" className={styles.smallLogo} />
          <div className={styles.divider}></div>
          <img src="/sibur-logo.png" alt="SIBUR" className={styles.siburLogo} />
        </div>
      </Link>
    </header>
  );
};