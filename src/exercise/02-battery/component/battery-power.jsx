import styles from "../Battery.module.css";

// 파워 온오프 여부, 버튼 활성화 여부, 토글 함수 전달받음
export default function BatteryPower({ isOn, disabled, onToggle }) {
  return (
    <button
      type="button"
      className={styles.power}
      aria-pressed={isOn}
      disabled={disabled}
      onClick={onToggle}
    >
      {isOn ? "전원 끄기" : "전원 켜기"}
    </button>
  );
}
