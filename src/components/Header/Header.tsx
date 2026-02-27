// Header.tsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className={styles.header}>
      <Link to="/" onClick={() => setIsOpen(false)}>
        <div className={styles.logo}>HACKATHON 3 CAPITALS</div>
      </Link>
    </header>
  );
};