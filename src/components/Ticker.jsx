import styles from './Ticker.module.css'

const items = [
  'Web Sites', 'SEO Local', 'Google Meu Negócio', 'Landing Pages',
  'Lojas Virtuais', 'Sites Institucionais', 'Posicionamento Orgânico', 'Design Personalizado',
]

export default function Ticker() {
  const doubled = [...items, ...items]
  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <span key={i} className={styles.item}>
            {item} <b>·</b>
          </span>
        ))}
      </div>
    </div>
  )
}
