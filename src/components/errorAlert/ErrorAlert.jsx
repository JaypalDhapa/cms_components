import React from "react";
import styles from "./ErrorAlert.module.css";

const ErrorAlert = ({ children }) => {
  return (
    <div
      className={styles.container}
      role="alert"
      tabIndex="-1"
      aria-labelledby="hs-with-list-label"
    >
      <div className={styles.flex}>
        <div className={styles.iconWrapper}>
          <svg
            className={styles.icon}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="m15 9-6 6" />
            <path d="m9 9 6 6" />
          </svg>
        </div>

        <div className={styles.content}>
          {children}
        </div>
      </div>
    </div>
  );
};

export default ErrorAlert;