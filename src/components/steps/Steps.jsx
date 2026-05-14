import React from "react";
import styles from "./Steps.module.css";

export function Steps({ children }) {
  return (
    <div className={styles.container}>
      {React.Children.map(children, (child, index) => {
        return React.cloneElement(child, {
          stepNumber: index + 1
        });
      })}
    </div>
  );
}