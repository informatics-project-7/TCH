import { useState } from 'react';
import { RegistrationModal } from '../../components/RegistrationModal/RegistrationModal';
import { CaseCard } from '../../components/CaseCard/CaseCard';
import { casesData } from '../../data/casesData';
import styles from './HomePage.module.css';

export const HomePage = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.logoWrapper}>
          <img src="/About.svg" alt="Иннохакатон" className={styles.hackathonLogo} />
        </div>
        <p className={styles.subtitle}>
          Объединяем таланты Москвы, Санкт-Петербурга и Казани в Иннополисе
        </p>
        <p className={styles.date}>
          Дата проведения: 25–27 марта 2026
        </p>
        <p className={styles.description}>
          Трёхдневный интенсив, где лучшие студенты решают реальные задачи 
          от партнёров и создают инновационные решения будущего.
        </p>
        <button className={styles.ctaBtn} onClick={() => setModalOpen(true)}>
          Зарегистрировать команду
        </button>
      </section>

      <section className={styles.cases}>
        <h2>Кейсы хакатона</h2>
        <div className={styles.grid}>
          {casesData.map(c => <CaseCard key={c.id} data={c} />)}
        </div>
      </section>

      <RegistrationModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};