import { useState, useEffect } from 'react';
import { LIVE_EVENTS } from '../data';
import OddButton from './OddButton';
import styles from './LiveSection.module.css';

function LiveCard({ event }) {
  const [scores, setScores] = useState({
    a: event.teamA.score,
    b: event.teamB.score,
  });
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    const id = setInterval(() => {
      if (Math.random() < 0.3) {
        const side = Math.random() < 0.5 ? 'a' : 'b';
        setScores(prev => ({ ...prev, [side]: prev[side] + 1 }));
        setFlash(side);
        setTimeout(() => setFlash(null), 500);
      }
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const matchLabel = `${event.teamA.name} vs ${event.teamB.name} (AO VIVO)`;

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.sport}>{event.sport}</span>
        <span className={styles.clock}>{event.clock}</span>
      </div>

      <div className={styles.scoreRow}>
        <div className={styles.teamBlock}>
          <div className={styles.teamName}>{event.teamA.name}</div>
          <div className={`${styles.score} ${event.teamA.winning ? styles.winning : ''} ${flash === 'a' ? styles.flash : ''}`}>
            {scores.a}
          </div>
        </div>

        <div className={styles.divider}>
          <div className={styles.divLine} />
          <span className={styles.divLabel}>AO VIVO</span>
          <div className={styles.divLine} />
        </div>

        <div className={styles.teamBlock}>
          <div className={styles.teamName}>{event.teamB.name}</div>
          <div className={`${styles.score} ${event.teamB.winning ? styles.winning : ''} ${flash === 'b' ? styles.flash : ''}`}>
            {scores.b}
          </div>
        </div>
      </div>

      <div className={styles.oddsStrip}>
        <OddButton sport={event.sport} match={matchLabel} selection={event.teamA.name}       odd={event.odds.a}    label={event.teamA.name} />
        <OddButton sport={event.sport} match={matchLabel} selection={event.drawLabel ?? 'Impasse'} odd={event.odds.draw} label={event.drawLabel ?? 'Impasse'} />
        <OddButton sport={event.sport} match={matchLabel} selection={event.teamB.name}       odd={event.odds.b}    label={event.teamB.name} />
      </div>
    </div>
  );
}

export default function LiveSection() {
  return (
    <section id="aovivo" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.liveBadge}>
            <span className={styles.liveDot} />
            Ao Vivo
          </div>
          <h2 className={styles.title}>EM ANDAMENTO</h2>
          <p className={styles.sub}>Assembleias e negociações ao vivo. Odds mudam a cada novo voto.</p>
        </div>

        <div className={styles.grid}>
          {LIVE_EVENTS.map(e => <LiveCard key={e.id} event={e} />)}
        </div>
      </div>
    </section>
  );
}
