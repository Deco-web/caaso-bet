import styles from './Footer.module.css';

const FOOTER_LINKS = {
  Plataforma: ['Apostas Esportivas', 'Ao Vivo', 'Torneios', 'Ranking', 'Promoções'],
  Esportes:   ['Futebol', 'Basquete', 'Vôlei', 'Atletismo', 'Natação'],
  Suporte:    ['Central de Ajuda', 'Apostas Responsáveis', 'Termos de Uso', 'Privacidade', 'Contato'],
};

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <svg width="30" height="34" viewBox="0 0 40 46" fill="none">
                <path d="M20 2L38 9V24C38 35 30 43 20 45.5C10 43 2 35 2 24V9L20 2Z"
                  fill="#06080F" stroke="#F5C400" strokeWidth="2" />
                <path d="M20 8L32 13V24C32 32 26.5 38.5 20 40.5C13.5 38.5 8 32 8 24V13L20 8Z"
                  fill="#0052B4" fillOpacity="0.7" />
                <line x1="8" y1="24" x2="32" y2="24" stroke="#F5C400" strokeWidth="0.8" strokeOpacity="0.5" />
                <text x="20" y="21" fontFamily="'IBM Plex Mono', monospace" fontSize="6.5"
                  fill="#F5C400" textAnchor="middle" fontWeight="700" letterSpacing="0.5">CAASO</text>
                <text x="20" y="32" fontFamily="'IBM Plex Mono', monospace" fontSize="8"
                  fill="#ffffff" textAnchor="middle" fontWeight="700" letterSpacing="2">USP</text>
              </svg>
              <div>
                <div className={styles.logoName}>CAASO BET</div>
                <div className={styles.logoMotto}>Scientia Vinces</div>
              </div>
            </div>
            <p className={styles.brandDesc}>
              Plataforma de apostas esportivas universitárias do Centro Acadêmico
              Armando de Salles Oliveira — USP São Carlos. Aposte com responsabilidade.
            </p>
          </div>

          {Object.entries(FOOTER_LINKS).map(([col, links]) => (
            <div key={col}>
              <p className={styles.colTitle}>{col}</p>
              <div className={styles.links}>
                {links.map(l => <a key={l} href="#">{l}</a>)}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <p className={styles.disclaimer}>
            <strong>⚠️ PROJETO EDUCACIONAL:</strong> Este site foi desenvolvido exclusivamente
            para fins de competição acadêmica no <strong>Sebrae Universitário 2026</strong>.
            Não realiza apostas reais ou movimentações financeiras. Desenvolvido pela equipe{' '}
            <strong>CAASO — USP São Carlos</strong>.
          </p>
          <p className={styles.copy}>© 2026 CAASO BET · USP São Carlos</p>
        </div>
      </div>
    </footer>
  );
}
