import { RANKING, PRIZES } from '../data';
import styles from './Ranking.module.css';

const POS_CLASS = { 1: styles.gold, 2: styles.silver, 3: styles.bronze };

export default function Ranking() {
  return (
    <section id="ranking" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.label}>Classificação</p>
          <h2 className={styles.title}>TOP PROFETAS</h2>
          <p className={styles.sub}>Os maiores acertadores das greves universitárias da semana.</p>
        </div>

        <div className={styles.grid}>
          {/* Tabela */}
          <div className={styles.table}>
            <div className={styles.tableHead}>
              <span>#</span>
              <span>Apostador</span>
              <span>Acertos</span>
              <span>Taxa</span>
              <span>Lucro</span>
            </div>

            {RANKING.map(r => (
              <div key={r.pos} className={styles.row}>
                <span className={`${styles.pos} ${POS_CLASS[r.pos] ?? ''}`}>{r.pos}</span>

                <div className={styles.user}>
                  <div className={styles.avatar}>{r.initials}</div>
                  <div>
                    <div className={styles.name}>{r.name}</div>
                    <div className={styles.course}>{r.course}</div>
                  </div>
                </div>

                <span className={styles.wins}>
                  {r.wins} <span className={styles.of}>/ {r.total}</span>
                </span>
                <span className={styles.val}>{r.rate}</span>
                <span className={styles.profit}>{r.profit}</span>
              </div>
            ))}
          </div>

          {/* Card de prêmios */}
          <div className={styles.prizeCard}>
            <div className={styles.prizeHeader}>
              <p className={styles.prizeLabel}>Premiação Semanal</p>
              <p className={styles.prizePool}>R$<span>3.500</span></p>
            </div>

            <div className={styles.prizeList}>
              {PRIZES.map(p => (
                <div key={p.label} className={styles.prizeItem}>
                  <span className={styles.prizeMedal}>{p.medal}</span>
                  <span className={styles.prizeItemLabel}>{p.label}</span>
                  <span className={`${styles.prizeVal} ${p.highlight ? styles.prizeHighlight : ''}`}>
                    {p.value}
                  </span>
                </div>
              ))}
            </div>

            <div className={styles.prizeCta}>
              <button className={styles.prizeBtn}>Ver Torneios →</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
