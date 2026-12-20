import styles from "../Battery.module.css";

// 배터리 로그 영역 숨김 여부, 충전 횟수, 마지막 충전 직전 퍼센트, 로그 목록 데이터를 전달받음
export default function BatteryRecord({
  hidden,
  chargeCount,
  lastChargePercent,
  logs,
}) {
  return (
    <section className={styles.record} hidden={hidden}>
      <strong>누적 충전 {chargeCount}회</strong>
      <p>
        {/* 충전 이력 유무에 따른 출력 */}
        {chargeCount === 0
          ? "충전 이력이 없습니다."
          : `마지막 충전 직전 ${lastChargePercent}%`}
      </p>
      <ol>
        {/* 전달받은 데이터를 토대로 목록 생성 */}
        {logs.map((log, index) => (
          <li key={index}>
            {`${log.text} - ${log.beforePercent}%에서 ${log.afterPercent}%로 변경`}
          </li>
        ))}
      </ol>
    </section>
  );
}
