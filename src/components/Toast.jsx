import { useBetSlip } from '../context/BetSlipContext';
import styles from './Toast.module.css';

export default function Toast() {
  const { toast } = useBetSlip();

  return (
    <div className={`${styles.toast} ${toast ? styles.show : ''}`}>
      🎯 {toast}
    </div>
  );
}
