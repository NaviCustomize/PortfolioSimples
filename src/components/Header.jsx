import { useState } from 'react';
import * as styles from './Header.module.css'

export default function Header() {
  const [exibirContato, setExibirContato] = useState(false);

  return (
    <header className={styles.header}>
      <h1>Kenji Neves Okubo Lima</h1>
      <p className={styles.subtitulo}>
        Tecnólogo em Análise e Desenvolvimento de Sistemas | Backend Developer
      </p>

      <button className={styles.btnContato} onClick={() => setExibirContato(!exibirContato)}>
        {exibirContato ? "Ocultar Contatos" : "Mostrar Contatos"}
      </button>

      {exibirContato && (
        <div className={styles.infoContato}>
          <p>📧 naviCustomizer@gmail.com</p>
          <p>🔗 <a href="https://www.linkedin.com/in/navicustomizer/" target="_blank">Link do Linkedin</a></p>
        </div>
      )}
    </header>
  );
}
