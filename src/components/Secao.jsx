import CardExperiencia from './CardExperiencia';
import * as styles from './Secao.module.css'

export default function Secao() {
  const dadosPortfolio = [
    {
      id: 1,
      titulo: "Desenvolvedor Backend (Java / Spring Boot)",
      subtitulo: "Projetos de APIs RESTful",
      periodo: "Atual",
      descricao: "Criação de APIs utilizando Spring Boot, Hibernate/JPA, validações de endpoints no Postman e persistência de dados com PostgreSQL e MySQL."
    },
    {
      id: 2,
      titulo: "Sistema GeoSafe",
      subtitulo: "Projeto de Monitoramento em Tempo Real",
      periodo: "2026",
      descricao: "Desenvolvimento de um sistema focado na detecção de riscos de deslizamentos utilizando sensores em tempo real para a região de Petrópolis."
    },
    {
      id: 3,
      titulo: "1º Lugar em Desempenho e Projetos",
      subtitulo: "Inovatec — Fametro",
      periodo: "Destaque Acadêmico",
      descricao: "Conquistado o primeiro lugar geral em projetos e desempenho acadêmico entre todas as turmas de Análise e Desenvolvimento de Sistemas (ADS)."
    }
  ];

  return (
    <section className={styles.container}>
      <h2 className={styles.titulo}>Experiência e Projetos de Destaque</h2>

      <div>
        {dadosPortfolio.map((item) => (
          <CardExperiencia 
            key={item.id}
            titulo={item.titulo}
            subtitulo={item.subtitulo}
            periodo={item.periodo}
            descricao={item.descricao}
          />
        ))}
      </div>
    </section>
  );
}