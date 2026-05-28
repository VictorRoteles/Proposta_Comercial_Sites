import Reveal from './Reveal'
import styles from './Includes.module.css'

const items = [
  { n: '01', title: 'Plugins Originais', desc: 'Todos os plugins utilizados no desenvolvimento serão originais, sem nulidade, além de 100% seguros.' },
  { n: '02', title: 'Responsividade', desc: 'Seu site será adaptado para a melhor experiência em todos os dispositivos — mobile, tablet e desktop.' },
  { n: '03', title: 'Otimização SEO', desc: 'Boas práticas de SEO para melhor visibilidade e ranqueamento nos mecanismos de busca do Google.' },
  { n: '04', title: 'Carregamento Rápido', desc: 'Técnicas avançadas de otimização garantindo velocidade e alto desempenho para o seu site.' },
  { n: '05', title: 'Layout Visual Único', desc: 'Criação e implementação de layout personalizado e exclusivo, desenvolvido especialmente para o seu projeto.' },
  { n: '06', title: 'Suporte 100%', desc: 'Acompanhamento personalizado com suporte para desenvolvimento, manutenção e ajustes posteriores.' },
  { n: '07', title: 'Controle de Métricas', desc: 'Ferramenta integrada para analisar as métricas de tráfego, acessos e desempenho do seu site.' },
]

export default function Includes() {
  return (
    <section className={styles.section} id="includes">
      <div className={styles.header}>
        <Reveal><p className={styles.label}>O que está incluso?</p></Reveal>
        <Reveal delay={0.1}>
          <h2 className={styles.title}>Tudo que você precisa para <span>estar online</span></h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className={styles.sub}>Confira tudo que está incluso no processo de desenvolvimento do seu site.</p>
        </Reveal>
      </div>
      <div className={styles.grid}>
        {items.map((item, i) => (
          <Reveal key={item.n} delay={(i % 3) * 0.1}>
            <div className={styles.card}>
              <span className={styles.num}>{item.n}</span>
              <div>
                <div className={styles.cardTitle}>{item.title}</div>
                <div className={styles.cardDesc}>{item.desc}</div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
