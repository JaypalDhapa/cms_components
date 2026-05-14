import styles from "./Highlight.module.css";

export function Highlight({ children ,color,bg}) {
  const defaultBg = "#dedede4d";
  const defaultColor = "rgb(225, 22, 62)";
  return <span 
  className={styles.highlight}
  style={{
    backgroundColor: bg ? `${bg}`:defaultBg,
    color: color || defaultColor,
  }}
  >{children}</span>;
}
