import React, { useState } from "react";
import styles from "./Tabs.module.css";
import { Tab } from "./Tab";

export function Tabs({ children }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        {React.Children.map(children, (child, index) => (
          <button
            key={index}
            className={`${styles.tabButton} ${
              activeIndex === index ? styles.activeTab : ""
            }`}
            onClick={() => setActiveIndex(index)}
          >
            {child.props.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className={styles.content}>
        {children[activeIndex]}
      </div>
    </div>
  );
}