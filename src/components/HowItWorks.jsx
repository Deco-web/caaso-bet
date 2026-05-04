import styles from './HowItWorks.module.css';

const STEPS = [
  { num: '01', icon: '🎓', label: 'Passo 01', title: 'Cadastre-se',
    desc: 'Crie sua conta com seu e-mail USP. Verificação rápida e segura em menos de 2 minutos.' },
  { num: '02', icon: '💰', label: 'Passo 02', title: 'Deposite',
    desc: 'Adicione créditos via PIX ou cartão. Saldo disponível instantaneamente para suas apostas.' },
  { num: '03', icon: '📢', label: 'Passo 03', title: 'Aposte na Greve',
    desc: 'Escolha a greve, monte seu bilhete múltiplo e preveja se a reitoria vai ceder — ou os trabalhadores vão manter a pressão.' },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <p className={styles.label}>Como Funciona</p>
          <h2 className={styles.title}>SIMPLES E RÁPIDO</h2>
          <p className={styles.sub}>Comece a apostar nos movimentos grevistas da USP em três passos simples.</p>
        </div>

        <div className={styles.grid}>
          {STEPS.map(s => (
            <div key={s.num} className={styles.card}>
              <span className={styles.bgNum}>{s.num}</span>
              <div className={styles.icon}>{s.icon}</div>
              <p className={styles.step}>{s.label}</p>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <button className={styles.btn}>Criar Conta Grátis →</button>
        </div>
      </div>
    </section>
  );
}
