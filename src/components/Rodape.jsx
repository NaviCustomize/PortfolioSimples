import * as styles from './Rodape.module.css'

export default function Rodape() {
  return (
    <footer className={styles.footer}>
      <p>© {new Date().getFullYear()} — Desenvolvido com React e Vite.</p>
    </footer>
  );
}
