import { useBetSlip } from '../context/BetSlipContext';
import styles from './Hero.module.css';

const PREVIEW_BETS = [
  { sport: '⚽ Futebol — ICMC vs EESC', team: 'ICMC Spiders', sel: 'Vitória ICMC', odd: '2.15' },
  { sport: '🏀 Basquete — USP vs UNICAMP', team: 'USP Macacos', sel: 'Dupla Chance 1X', odd: '1.55' },
  { sport: '🏐 Vôlei — IME vs POLI', team: 'IME vs POLI', sel: 'POLI Vence', odd: '1.80' },
];

const TOTAL_ODDS = (2.15 * 1.55 * 1.80).toFixed(2);
const POTENTIAL = (50 * parseFloat(TOTAL_ODDS)).toFixed(2).replace('.', ',');

export default function Hero() {
  const { openSlip } = useBetSlip();

  return (
    <section className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.gridLines} />

      <div className={styles.inner}>
        {/* Left */}
        <div>
          <div className={styles.tag}>
            <span className={styles.tagDot} />
            Campeonatos Universitários USP 2026
          </div>

          <h1 className={styles.headline}>
            APOSTE COM<br />
            <em className={styles.accent}>CONHECIMENTO</em>
          </h1>

          <p className={styles.sub}>
            A plataforma de apostas esportivas da <strong>USP — CAASO</strong>.
            Acompanhe e aposte nos jogos universitários com as melhores odds
            do campeonato interunidades.
          </p>

          <div className={styles.cta}>
            <button className={styles.btnHero} onClick={openSlip}>
              Apostar Agora
            </button>
            <button
              className={styles.btnOutline}
              onClick={() => document.getElementById('eventos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Eventos
            </button>
          </div>

          <div className={styles.stats}>
            {[
              { num: '2.4K', label: 'Apostadores' },
              { num: '18',   label: 'Esportes'    },
              { num: 'R$48K',label: 'Prêmios'     },
              { num: '97',   label: 'Eventos/mês' },
            ].map(s => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bet slip preview */}
        <div className={styles.slipCard}>
          <div className={styles.slipHeader}>
            <span className={styles.slipTitle}>Bilhete de Apostas</span>
            <span className={styles.slipBadge}>{PREVIEW_BETS.length}</span>
          </div>

          {PREVIEW_BETS.map((b, i) => (
            <div key={i} className={styles.slipMatch}>
              <div className={styles.slipSport}>{b.sport}</div>
              <div className={styles.slipTeam}>{b.team}</div>
              <div className={styles.slipSel}>
                {b.sel} — <span>{b.odd}</span>
              </div>
            </div>
          ))}

          <div className={styles.slipFooter}>
            <input className={styles.slipInput} type="number" placeholder="Valor da aposta (R$)" defaultValue="50" />
            <div className={styles.oddsRow}>
              <span>Odd Total (Múltipla)</span>
              <span className={styles.oddsVal}>{TOTAL_ODDS}</span>
            </div>
            <div className={styles.potential}>
              <span>Ganho Potencial</span>
              <span>R$ {POTENTIAL}</span>
            </div>
            <button className={styles.slipBtn} onClick={openSlip}>
              Confirmar Aposta →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
