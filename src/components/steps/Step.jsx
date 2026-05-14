import styles from "./Steps.module.css";

export function Step({ title, children, stepNumber ,circleColor,circleBg,titleColor,descriptionColor}) {
  return (
    <div className={styles.step}>
      {/* Circle */}
      <div className={styles.circle}>
        {stepNumber}
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.title}>{title}</div>
        <div className={styles.description}>{children}</div>
      </div>
    </div>
  );
}