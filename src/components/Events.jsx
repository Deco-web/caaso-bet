import { useState } from 'react';
import { CATEGORIAS, GREVES } from '../data';
import EventCard from './EventCard';
import styles from './Events.module.css';

export default function Events() {
  const [activeTab, setActiveTab] = useState('docentes');
  const events = GREVES[activeTab] ?? [];

  return (
    <section id="eventos" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.label}>Apostas em Destaque</p>
          <h2 className={styles.title}>GREVES EM DISPUTA</h2>
          <p className={styles.sub}>Escolha a categoria e aposte no desfecho dos movimentos grevistas da USP.</p>
        </div>

        <div className={styles.tabs}>
          {CATEGORIAS.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.active : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.grid}>
          {events.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
}
