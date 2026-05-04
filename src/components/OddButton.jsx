import { useBetSlip } from '../context/BetSlipContext';
import styles from './OddButton.module.css';

export default function OddButton({ sport, match, selection, odd, label }) {
  const { toggleOdd, isSelected } = useBetSlip();
  const selected = isSelected(match, selection);

  return (
    <button
      className={`${styles.btn} ${selected ? styles.selected : ''}`}
      onClick={() => toggleOdd(sport, match, selection, odd)}
    >
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{odd.toFixed(2)}</span>
    </button>
  );
}
