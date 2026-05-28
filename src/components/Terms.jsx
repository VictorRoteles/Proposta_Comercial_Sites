import Reveal from './Reveal'
import styles from './Terms.module.css'

const terms = [
  {
    icon: '💳',
    title: 'Forma de Pagamento',
    text: 'Ao fechar o projeto, é necessário realizar 50% de entrada e 50% na entrega. Podendo ser feito via PIX, boleto ou cartão de crédito (com acréscimo de parcelas da maquininha).',
  },
  {
    icon: '📅',
    title: 'Prazo de Entrega',
    text: 'Prazo de entrega do site é de 7 a 30 dias úteis, dependendo do tipo de site e quantidade de páginas solicitadas e acordadas durante o projeto.',
  },
  {
    icon: '📋',
    title: 'Contrato',
    text: 'Todo projeto é acordado com um contrato formal com validade jurídica, que estabelece regras, diretrizes entre as partes e outras particularidades relevantes.',
  },
  {
    icon: '🔧',
    title: 'Garantia & Alterações',
    text: 'Ao apresentar o projeto, o cliente tem até 3 dias para solicitar qualquer alteração ou ajuste. Após este prazo, alterações adicionais serão cobradas conforme acordado entre as partes.',
  },
]

export default function Terms() {
  return (
    <section className={styles.section} id="terms">
      <div className={styles.header}>
        <Reveal><p className={styles.label}>Transparência</p></Reveal>
        <Reveal delay={0.1}><h2 className={styles.title}>Conheça os <span>termos</span></h2></Reveal>
      </div>
      <div className={styles.grid}>
        {terms.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.1}>
            <div className={styles.card}>
              <div className={styles.icon}>{t.icon}</div>
              <div className={styles.cardTitle}>{t.title}</div>
              <div className={styles.cardText}>{t.text}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
