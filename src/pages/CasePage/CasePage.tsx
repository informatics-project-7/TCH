import { useParams, Link } from 'react-router-dom';
import { casesData } from '../../data/casesData';
import styles from './CasePage.module.css';

export const CasePage = () => {
  const { id } = useParams<{ id: string }>();
  const caseData = casesData.find((c) => c.id === Number(id));

  if (!caseData) {
    return (
      <div className={styles.notFound}>
        <h1>Кейс не найден</h1>
        <Link to="/" className={styles.backLink}>← Вернуться на главную</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>← Все кейсы</Link>
      
      <article className={styles.case}>
        <div className={styles.imageWrapper}>
          <img src={caseData.image} alt={caseData.title} className={styles.image} />
        </div>
        
        <div className={styles.content}>
          <h1 className={styles.title}>{caseData.title}</h1>
          <p className={styles.subtitle}>{caseData.shortDesc}</p>
          
          <section className={styles.section}>
            <h2>Описание задачи</h2>
            <p className={styles.description}>{caseData.fullDesc}</p>
          </section>
          
          <section className={styles.section}>
            <h2>Необходимые роли</h2>
            <div className={styles.roles}>
              {caseData.roles.map((role, i) => (
                <span key={i} className={styles.roleTag}>{role}</span>
              ))}
            </div>
          </section>
          
          <section className={styles.section}>
            <h2>Требования</h2>
            <ul className={styles.requirements}>
              <li>Команда от 2 до 5 человек</li>
              <li>Наличие капитана команды</li>
              <li>Готовность работать 3 дня интенсивно</li>
              <li>Презентация решения в финале</li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
};