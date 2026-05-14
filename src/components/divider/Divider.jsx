import styles from "./Divider.module.css";

export function Divider({ label }) {
    return (
      <div className={`${styles.wrapper} ${label ? styles.withLabel : ""}`}>
        <div className={styles.line} />
        {label && <span className={styles.label}>{label}</span>}
        <div className={styles.line} />
      </div>
    );
  }