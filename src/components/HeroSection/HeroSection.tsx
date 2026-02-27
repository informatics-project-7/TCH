import styles from './HeroSection.module.css';

interface Props {
  onRegisterClick: () => void;
}

export const HeroSection = ({ onRegisterClick }: Props) => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Хакатон Трёх Столиц</h1>
        <p className={styles.subtitle}>
          Объединяем таланты Москвы, Петербурга и Казани в Иннополисе
        </p>
        <p className={styles.description}>
          Трёхдневный интенсив, где лучшие студенты решают реальные задачи 
          от партнёров и создают инновационные решения будущего.
        </p>
        <button className={styles.ctaBtn} onClick={onRegisterClick}>
          Зарегистрировать команду
        </button>
      </div>
    </section>
  );
};