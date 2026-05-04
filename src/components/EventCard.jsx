import OddButton from './OddButton';
import styles from './EventCard.module.css';

export default function EventCard({ event }) {
  const { id, sport, time, teamA, teamB, odds, drawLabel } = event;
  const matchLabel = `${teamA.name} vs ${teamB.name}`;

  return (
    <div className={styles.card}>
      <div className={styles.meta}>
        <span className={styles.sportBadge}>{sport}</span>
        <span className={styles.time}>🕐 {time}</span>
      </div>

      <div className={styles.teams}>
        <div className={styles.team}>
          <div className={styles.avatar}>{teamA.abbr}</div>
          <span className={styles.teamName}>{teamA.name}</span>
        </div>
        <span className={styles.vs}>VS</span>
        <div className={styles.team}>
          <div className={styles.avatar}>{teamB.abbr}</div>
          <span className={styles.teamName}>{teamB.name}</span>
        </div>
      </div>

      <div className={styles.odds}>
        <OddButton sport={sport} match={matchLabel} selection={`${teamA.name} Vence`} odd={odds.a} label={teamA.abbr} />
        <OddButton sport={sport} match={matchLabel} selection={drawLabel ?? 'Empate'} odd={odds.draw} label={drawLabel ?? 'Empate'} />
        <OddButton sport={sport} match={matchLabel} selection={`${teamB.name} Vence`} odd={odds.b} label={teamB.abbr} />
      </div>
    </div>
  );
}
