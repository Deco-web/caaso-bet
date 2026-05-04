import { useState } from 'react';
import { useBetSlip } from '../context/BetSlipContext';
import styles from './BetSlip.module.css';

export default function BetSlip() {
  const { items, isOpen, totalOdds, removeItem, clearSlip, closeSlip } = useBetSlip();
  const [stake, setStake] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const potential = stake ? (parseFloat(stake) * totalOdds).toFixed(2) : '0,00';

  const handlePlace = () => {
    if (!stake || parseFloat(stake) <= 0 || items.length === 0) return;
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      setStake('');
      clearSlip();
      closeSlip();
    }, 2000);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayShow : ''}`}
        onClick={closeSlip}
      />

      {/* Sidebar */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <span className={styles.title}>Bilhete de Apostas</span>
          <button className={styles.closeBtn} onClick={closeSlip}>✕</button>
        </div>

        <div className={styles.content}>
          {confirmed ? (
            <div className={styles.confirmed}>
              <span className={styles.confirmedIcon}>✅</span>
              <p className={styles.confirmedText}>Aposta confirmada!</p>
              <p className={styles.confirmedSub}>Ganho potencial: <strong>R$ {potential}</strong></p>
            </div>
          ) : items.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🎯</span>
              <p>Nenhuma aposta selecionada.<br />Clique nas odds para adicionar.</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.match} className={styles.item}>
                <div className={styles.itemSport}>{item.sport}</div>
                <div className={styles.itemMatch}>{item.match}</div>
                <div className={styles.itemSel}>
                  {item.selection} — <span>{item.odd.toFixed(2)}</span>
                </div>
                <button className={styles.removeBtn} onClick={() => removeItem(item.match)}>✕</button>
              </div>
            ))
          )}
        </div>

        <div className={styles.footer}>
          <div className={styles.oddsRow}>
            <span>Odd Total</span>
            <span className={styles.oddsVal}>{totalOdds.toFixed(2)}</span>
          </div>

          <input
            className={styles.stakeInput}
            type="number"
            placeholder="Valor da aposta (R$)"
            value={stake}
            onChange={e => setStake(e.target.value)}
            min="1"
          />

          <div className={styles.winnings}>
            <span>Ganho Potencial</span>
            <span>R$ {potential.replace('.', ',')}</span>
          </div>

          <button
            className={styles.placeBtn}
            disabled={items.length === 0 || !stake || parseFloat(stake) <= 0}
            onClick={handlePlace}
          >
            Confirmar Aposta
          </button>
        </div>
      </aside>
    </>
  );
}
