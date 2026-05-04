import { useState } from 'react';
import { SPORTS_TABS, EVENTS } from '../data';
import EventCard from './EventCard';
import styles from './Events.module.css';

export default function Events() {
  const [activeTab, setActiveTab] = useState('futebol');
  const events = EVENTS[activeTab] ?? [];

  return (
    <section id="eventos" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.label}>Eventos em Destaque</p>
          <h2 className={styles.title}>PRÓXIMAS PARTIDAS</h2>
          <p className={styles.sub}>Escolha seu esporte e aposte nos times da USP e competidores.</p>
        </div>

        <div className={styles.tabs}>
          {SPORTS_TABS.map(tab => (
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
