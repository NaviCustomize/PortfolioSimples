import * as styles from './CardExperiencia.module.css'

export default function CardExperiencia({ titulo, subtitulo, periodo, descricao }) {
  return (
    <div className={styles.card}>
      <h3 className={styles.titulo}>{titulo}</h3>
      <h4 className={styles.subtitulo}>{subtitulo}</h4>
      <span className={styles.periodo}>🗓 {periodo}</span>
      <p className={styles.descricao}>{descricao}</p>
    </div>
  );
}
