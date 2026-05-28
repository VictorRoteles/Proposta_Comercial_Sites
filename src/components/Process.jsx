import { motion } from 'framer-motion'
import Reveal from './Reveal'
import styles from './Process.module.css'

const steps = [
  { n: '01', title: 'Fechamento', desc: 'Para iniciarmos o projeto é cobrado 50% do valor (entrada), seguido do envio do formulário de briefing completo.' },
  { n: '02', title: 'Alinhamento', desc: 'Discutimos qualquer detalhe relevante — cores, estilos, referências — para sermos assertivos no desenvolvimento.' },
  { n: '03', title: 'Execução', desc: 'Após fechamento e alinhamento, iniciamos a execução e desenvolvimento completo do projeto.' },
  { n: '04', title: 'Apresentação', desc: 'O cliente acompanha o processo de criação e pode solicitar qualquer alteração desejada durante essa etapa.' },
  { n: '05', title: 'Alterações', desc: 'Pode ser solicitada correção conforme o alinhamento do cliente — todo o processo em até 3 dias úteis para correção.' },
  { n: '06', title: 'Finalização', desc: 'Após o pagamento restante e aprovação final, o cliente recebe o projeto funcionando e todo o treinamento necessário.' },
]

export default function Process() {
  return (
    <section className={styles.section} id="process">
      <div className={styles.header}>
        <Reveal><p className={styles.label}>Jornada</p></Reveal>
        <Reveal delay={0.1}><h2 className={styles.title}>Processo de <span>desenvolvimento</span></h2></Reveal>
      </div>
      <div className={styles.grid}>
        {steps.map((step, i) => (
          <Reveal key={step.n} delay={(i % 3) * 0.1}>
            <motion.div
              className={styles.card}
              whileHover={{ background: '#1a1a00', borderColor: 'rgba(200,255,0,0.25)' }}
              transition={{ duration: 0.25 }}
            >
              <div className={styles.num}>{step.n}</div>
              <div className={styles.cardTitle}>{step.title}</div>
              <div className={styles.cardDesc}>{step.desc}</div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
