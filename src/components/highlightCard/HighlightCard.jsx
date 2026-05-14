import styles from './highlightCard.module.css'

const HighlightCard = ({ type="info",title, children }) => {
  return (
    // <div className={styles.card}>
    //   {title && <div className={styles.title}>{title}</div>}
    //   <div className={styles.content}>{children}</div>
    // </div>
    <div className={`${styles.card} ${styles[type]}`}>
    {title && <div className={styles.title}>{title}</div>}
    <div className={styles.content}>{children}</div>
  </div>
  )
}

export default HighlightCard
