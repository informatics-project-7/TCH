import { Link } from 'react-router-dom';
import type { Case } from '../../data/casesData';
import styles from './CaseCard.module.css';

interface Props {
  data: Case;
}

export const CaseCard = ({ data }: Props) => {
  return (
    <Link to={`/cases/${data.id}`} className={styles.cardLink}>
      <article className={styles.card}>
        <div className={styles.imageWrapper}>
          <img src={data.image} alt={data.title} className={styles.image} />
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{data.title}</h3>
          <p className={styles.shortDesc}>{data.shortDesc}</p>
          <div className={styles.roles}>
            {data.roles.map((role: string, i: number) => (
              <span key={i} className={styles.roleTag}>{role}</span>
            ))}
          </div>
          <span className={styles.link}>
            Подробнее →
          </span>
        </div>
      </article>
    </Link>
  );
};