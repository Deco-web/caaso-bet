import OddButton from './OddButton';
import styles from './EventCard.module.css';

export default function EventCard({ event }) {
  const { category, icon, time, title, subtitle, optA, optB, odds, drawLabel } = event;

  return (
    <div className={styles.card}>
      <div className={styles.meta}>
        <span className={styles.sportBadge}>{icon} {category}</span>
        <span className={styles.time}>{time}</span>
      </div>

      <div className={styles.eventBody}>
        <div className={styles.eventTitle}>{title}</div>
        <div className={styles.eventSub}>{subtitle}</div>
      </div>

      <div className={styles.odds}>
        <OddButton sport={category} match={title} selection={optA}               odd={odds.a}    label={optA} />
        <OddButton sport={category} match={title} selection={drawLabel ?? 'Acordo'} odd={odds.draw} label={drawLabel ?? 'Acordo'} />
        <OddButton sport={category} match={title} selection={optB}               odd={odds.b}    label={optB} />
      </div>
    </div>
  );
}
