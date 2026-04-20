import React from "react";
import styles from "./SuccessAlert.module.css";

const SuccessAlert = ({ children }) => {
  return (
    <div className={styles.container} role="alert">
      <svg
        className={styles.icon}
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
        />
      </svg>

      <span className={styles.srOnly}>Success</span>

      <div>{children}</div>
    </div>
  );
};

export default SuccessAlert;