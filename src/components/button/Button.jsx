import styles from "./Button.module.css";

export function Button({ children, bg, color, ...props }) {
  return (
    <button
      className={styles.button}
      style={{
        backgroundColor: bg || "#3b82f6", // default blue
        color: color || "#ffffff"
      }}
      {...props}
    >
      {children}
    </button>
  );
}