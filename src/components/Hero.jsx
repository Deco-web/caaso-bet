import { useBetSlip } from '../context/BetSlipContext';
import styles from './Hero.module.css';

const PREVIEW_BETS = [
  { sport: '📢 Docentes · FFLCH Semana 4',   team: 'Greve dos Docentes',    sel: 'Greve Continua',    odd: '1.55' },
  { sport: '🔧 Funcionários · SINTUSP Dia 9', team: 'Técnicos Administrativos', sel: 'Acordo esta semana', odd: '3.10' },
  { sport: '🎓 Alunos · IFSC São Carlos',     team: 'Greve Estudantil',      sel: 'Não ocorre',        odd: '2.80' },
];

const TOTAL_ODDS = (1.55 * 3.10 * 2.80).toFixed(2);
const POTENTIAL  = (50 * parseFloat(TOTAL_ODDS)).toFixed(2).replace('.', ',');

export default function Hero() {
  const { openSlip } = useBetSlip();

  return (
    <section className={styles.hero}>
      <div className={styles.bg} />
      <div className={styles.gridLines} />

      <div className={styles.inner}>
        {/* Esquerda */}
        <div>
          <div className={styles.tag}>
            <span className={styles.tagDot} />
            Movimentos Grevistas USP 2026
          </div>

          <h1 className={styles.headline}>
            APOSTE NA
            <em className={styles.accent}>GREVE</em>
          </h1>

          <p className={styles.sub}>
            A plataforma de apostas nos movimentos grevistas da <strong>USP — CAASO</strong>.
            Preveja o desfecho das greves, assembleias e negociações
            com a reitoria.
          </p>

          <div className={styles.cta}>
            <button className={styles.btnHero} onClick={openSlip}>
              Apostar Agora
            </button>
            <button
              className={styles.btnOutline}
              onClick={() => document.getElementById('eventos')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Ver Greves
            </button>
          </div>

          <div className={styles.stats}>
            {[
              { num: '12',    label: 'Greves Ativas'  },
              { num: '47',    label: 'Encerradas/mês' },
              { num: 'R$48K', label: 'Prêmios'        },
              { num: '2.4K',  label: 'Apostadores'    },
            ].map(s => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bilhete de apostas */}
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
