import { useEffect, useState } from "react";
import BatteryDisplay from "./component/battery-display";
import BatteryActions from "./component/battery-actions";
import BatteryFooter from "./component/battery-footer";
import BatteryPower from "./component/battery-power";
import BatteryRecord from "./component/battery-record";
import getBatteryState from "./function/get-battery-state";
import styles from "./Battery.module.css";

export default function Battery() {
  // 배터리 퍼센트에 따른 상태 설정들
  const [batteryState, setBatteryState] = useState({
    percent: 40,
    color: "yellow",
    message: "배터리 충전이 필요합니다.",
  });

  // 배터리 충전 및 사용 기록
  const [logVisible, setLogVisible] = useState(false);
  const [logDatas, setLogDatas] = useState([]);
  const [chargeCount, setChargeCount] = useState(0);
  const [lastChargePercent, setLastChargePercent] = useState(40);

  // 전원 상태
  const [isOn, setIsOn] = useState(false);

  // 자동 방전 useEffect
  useEffect(() => {
    // 전원이 꺼져 있다면 종료
    if (!isOn) return;

    // 배터리 잔량이 0이면 종료
    if (!batteryState.percent) return;

    // 1초마다 자동 방전
    const timerId = setTimeout(() => {
      handleUseBattery();
    }, 1000);

    // 다음 실행 전이나 언마운트 시 기존 타이머 정리
    return () => {
      clearTimeout(timerId);
    };
  }, [isOn, batteryState.percent]);

  // 전원 토글 함수
  function powerToggle() {
    setIsOn((prev) => !prev);
  }

  // 배터리 사용 함수
  function handleUseBattery() {
    // 배터리 잔량이 0이면 실행하지 않음
    if (!batteryState.percent) {
      setIsOn(false);
      return;
    }

    // 사용 전후 퍼센트
    const prevPercent = batteryState.percent;
    const nextPercent = Math.max(prevPercent - 10, 0);

    // 배터리 충전 및 사용 기록, 배터리 상태 업데이트
    handleBatteryLog("사용", nextPercent, prevPercent);
    handleBatteryState(nextPercent);

    // 사용 후 퍼센트가 0이면 전원 종료
    if (!nextPercent) {
      setIsOn(false);
      return;
    }
  }

  // 배터리 충전 함수
  function handleChargeBattery() {
    // 충전 직전 퍼센트, 충전 횟수
    setLastChargePercent(batteryState.percent);
    setChargeCount((prev) => prev + 1);

    // 충전 전후 퍼센트
    const prevPercent = batteryState.percent;
    const nextPercent = Math.min(prevPercent + 10, 100);

    // 배터리 충전 및 사용 기록, 배터리 상태 업데이트
    handleBatteryLog("충전", nextPercent, prevPercent);
    handleBatteryState(nextPercent);
  }

  // 배터리 초기화 함수
  function handleResetBattery() {
    // 모든 값을 초기값으로 설정
    setLastChargePercent(40);
    setChargeCount(0);
    setLogDatas([]);
    setLogVisible(false);
    handleBatteryState(40);

    // 전원 종료
    setIsOn(false);
  }

  // 배터리 상태 설정 함수
  function handleBatteryState(nextPercent) {
    // getBatteryState 함수로 퍼센트에 맞는 상태를 가져와 배터리 상태 설정
    const nextState = getBatteryState(nextPercent);
    setBatteryState(nextState);
  }

  // 배터리 로그 기록 설정 함수
  function handleBatteryLog(action, nextPercent, prevPercent) {
    // 기존 배열에 이전, 이후 배터리 퍼센트를 객체로 추가
    setLogDatas((prev) => [
      ...prev,
      {
        beforePercent: prevPercent,
        afterPercent: nextPercent,
        text: action,
      },
    ]);
  }

  // ------------------------------

  return (
    <main className={styles["battery-app"]}>
      <div className={styles["battery-card"]}>
        {/* Battery header */}
        <header className={styles["battery-header"]}>
          <h1>Battery Simulator</h1>
          <span className={styles["battery-version"]}>V.01</span>
        </header>

        {/* Battery display */}
        <BatteryDisplay
          percent={batteryState.percent}
          color={batteryState.color}
          message={batteryState.message}
        />

        {/* Battery action */}
        <BatteryActions
          percent={batteryState.percent}
          onUse={handleUseBattery}
          onCharge={handleChargeBattery}
        />

        {/* Battery footer */}
        <BatteryFooter
          onToggleLog={() => setLogVisible((prev) => !prev)}
          onReset={handleResetBattery}
        />

        {/* Battery power */}
        <BatteryPower
          isOn={isOn}
          disabled={batteryState.percent === 0}
          onToggle={powerToggle}
        />

        {/* Battery record */}
        <BatteryRecord
          hidden={!logVisible}
          chargeCount={chargeCount}
          lastChargePercent={lastChargePercent}
          logs={logDatas}
        />
      </div>
    </main>
  );
}
