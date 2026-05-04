import { useBetSlip } from '../context/BetSlipContext';
import styles from './Header.module.css';

function Shield() {
  return (
    <svg width="40" height="46" viewBox="0 0 40 46" fill="none">
      {/* Escudo externo */}
      <path d="M20 2L38 9V24C38 35 30 43 20 45.5C10 43 2 35 2 24V9L20 2Z"
        fill="#06080F" stroke="#F5C400" strokeWidth="2" />
      {/* Fundo azul USP */}
      <path d="M20 8L32 13V24C32 32 26.5 38.5 20 40.5C13.5 38.5 8 32 8 24V13L20 8Z"
        fill="#0052B4" fillOpacity="0.7" />
      {/* Divisória horizontal */}
      <line x1="8" y1="24" x2="32" y2="24" stroke="#F5C400" strokeWidth="0.8" strokeOpacity="0.5" />
      {/* CAASO */}
      <text x="20" y="21" fontFamily="'IBM Plex Mono', monospace" fontSize="6.5"
        fill="#F5C400" textAnchor="middle" fontWeight="700" letterSpacing="0.5">CAASO</text>
      {/* USP */}
      <text x="20" y="32" fontFamily="'IBM Plex Mono', monospace" fontSize="8"
        fill="#ffffff" textAnchor="middle" fontWeight="700" letterSpacing="2">USP</text>
    </svg>
  );
}

const NAV_LINKS = [
  { href: '#eventos',    label: 'Apostas'     },
  { href: '#aovivo',     label: 'Ao Vivo'     },
  { href: '#torneios',   label: 'Torneios'    },
  { href: '#ranking',    label: 'Ranking'     },
  { href: '#conta',      label: 'Minha Conta' },
];

export default function Header() {
  const { items, openSlip } = useBetSlip();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a href="#" className={styles.logo}>
          <Shield />
          <div className={styles.logoText}>
            <span className={styles.logoName}>CAASO BET</span>
            <span className={styles.logoMotto}>Scientia Vinces</span>
          </div>
        </a>

        <nav className={styles.nav}>
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} className={styles.navLink}>{l.label}</a>
          ))}
        </nav>

        <div className={styles.actions}>
          {items.length > 0 && (
            <button className={styles.slipBtn} onClick={openSlip}>
              🎯 Bilhete
              <span className={styles.slipCount}>{items.length}</span>
            </button>
          )}
          <button className={styles.btnGhost}>Entrar</button>
          <button className={styles.btnPrimary}>Cadastrar</button>
        </div>
      </div>
    </header>
  );
}
