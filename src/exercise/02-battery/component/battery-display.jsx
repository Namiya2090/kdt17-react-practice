import styles from "../Battery.module.css";

// 현재 퍼센트와 상태 색상, 상태 메시지를 전달받음
export default function BatteryDisplay({ percent, color, message }) {
  return (
    <section className={styles["battery-display"]}>
      {/* Label */}
      <p className={styles["battery-label"]}>BATTERY LEVEL</p>
      {/* Percent */}
      <p className={styles["battery-percent"]}>
        <strong>{percent}</strong>
        <span>%</span>
      </p>
      {/* Guage */}
      <div className={styles["battery-gauge"]}>
        <div className={styles["battery-body"]}>
          <div className={`${styles["battery-cells"]} ${styles[color]}`}>
            {/* 현재 퍼센트가 각 항목 조건의 퍼센트의 이상이면 active 클래스를 추가하는 span 요소 10개 */}
            {Array.from({ length: 10 }, (_, index) => (
              <span
                key={index}
                className={`${styles["cell"]} ${percent >= (index + 1) * 10 ? styles["active"] : ""}`}
              />
            ))}
          </div>
        </div>
        <div className={styles["battery-terminal"]} />
      </div>
      {/* Scale */}
      <div className={styles["battery-scale"]}>
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
      {/* State message */}
      <p
        className={`${styles["battery-message"]} ${styles[color]}`}
        aria-live="polite"
      >
        {message}
      </p>
    </section>
  );
}
