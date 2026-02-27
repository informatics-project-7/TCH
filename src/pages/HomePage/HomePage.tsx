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
        <h1>Хакатон Трёх Столиц</h1>
        <p>Объединяем таланты Москвы, Петербурга и Казани в Иннополисе.</p>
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