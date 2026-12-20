import styles from "../Battery.module.css";

// 현재 퍼센트와 useBattery 함수, chargeBattery 함수를 전달 받음
export default function BatteryActions({ percent, onUse, onCharge }) {
  return (
    <div className={styles["battery-actions"]}>
      {/* Use */}
      <button
        type="button"
        className={styles["btn-use"]}
        onClick={onUse}
        // 퍼센트가 0이면 비활성화
        disabled={!percent}
      >
        <svg
          className={`${styles.bi} ${styles["bi-dash"]}`}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8" />
        </svg>
        사용하기
      </button>
      {/* Charge */}
      <button
        type="button"
        className={styles["btn-charge"]}
        onClick={onCharge}
        // 퍼센트가 100이면 비활성화
        disabled={percent === 100}
      >
        <svg
          className={`${styles.bi} ${styles["bi-plus"]}`}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4" />
        </svg>
        충전하기
      </button>
    </div>
  );
}
