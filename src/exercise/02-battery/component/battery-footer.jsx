import styles from "../Battery.module.css";

// 배터리 로그 표시를 토글하는 함수, resetBattery 함수를 전달 받음
export default function BatteryFooter({ onToggleLog, onReset }) {
  return (
    <div className={styles["battery-footer"]}>
      {/* Log */}
      <button
        type="button"
        className={styles["btn-history"]}
        onClick={onToggleLog}
      >
        충전 기록 확인
      </button>
      {/* Reset */}
      <button type="button" className={styles["btn-reset"]} onClick={onReset}>
        <svg
          className={`${styles.bi} ${styles["bi-arrow-clockwise"]}`}
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"
          />
          <path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466" />
        </svg>
        초기화
      </button>
    </div>
  );
}
