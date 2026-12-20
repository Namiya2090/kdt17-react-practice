import { useRef, useState } from "react";
import BatteryDisplay from "./component/battery-display";
import BatteryActions from "./component/battery-actions";
import BatteryFooter from "./component/battery-footer";
import BatteryPower from "./component/battery-power";
import BatteryRecord from "./component/battery-record";
import getBatteryState from "./function/get-battery-state";
import styles from "./Battery.module.css";

export default function Battery() {
  // 배터리 퍼센트에 따른 상태 설정들
  const [percent, setPercent] = useState(40);
  const [color, setColor] = useState("yellow");
  const [message, setMessage] = useState("배터리 충전이 필요합니다.");

  // 배터리 충전 및 사용 기록
  const [logVisible, setLogVisible] = useState(false);
  const [logDatas, setLogDatas] = useState([]);
  const chargeCount = useRef(0);
  const preChargePercent = useRef(40);
  const prePercent = useRef(40);

  // 전원 상태 및 타이머 아이디
  const [isOn, setIsOn] = useState(false);
  const timerId = useRef(null);

  // 배터리 사용 함수 최신화(타이머가 옛날 값을 가지는 것을 방지)
  const recentUseBattery = useRef(useBattery);
  recentUseBattery.current = useBattery;

  // 배터리 사용 함수
  function useBattery() {
    // 배터리 잔량이 0이면 실행하지 않음
    if (!percent) return powerOff();

    // 진행 중인 방전 타이머 해제
    const wasOn = isOn;
    if (wasOn) powerOff();

    // 사용 전 퍼센트를 기억
    prePercent.current = percent;

    // 사용 후 퍼센트(하한: 0)
    const nextPercent = Math.max(percent - 10, 0);
    // 배터리 충전 및 사용 기록, 배터리 상태 업데이트
    setBatteryLog("사용", nextPercent);
    setBatteryState(nextPercent);

    // 사용 후 퍼센트가 0이면 전원 종료 및 방전 타이머 재등록
    if (!nextPercent) return powerOff();
    if (wasOn) powerOn();
  }

  // 배터리 충전 함수
  function chargeBattery() {
    // 진행 중인 방전 타이머 해제
    const wasOn = isOn;
    if (wasOn) powerOff();

    // 충전 직전 퍼센트, 충전 횟수, 충전 전 퍼센트를 기억
    preChargePercent.current = percent;
    chargeCount.current += 1;
    prePercent.current = percent;

    // 충전 후 퍼센트(상한: 100)
    const nextPercent = Math.min(percent + 10, 100);
    // 배터리 충전 및 사용 기록, 배터리 상태 업데이트
    setBatteryLog("충전", nextPercent);
    setBatteryState(nextPercent);

    // 방전 타이머 재등록
    if (wasOn) powerOn();
  }

  // 배터리 초기화 함수
  function resetBattery() {
    // 모든 값을 초기값으로 설정
    preChargePercent.current = 40;
    chargeCount.current = 0;
    prePercent.current = 40;
    setLogDatas([]);
    setBatteryState(40);

    // 전원 종료
    powerOff();
  }

  // 배터리 상태 설정 함수
  function setBatteryState(nextPercent) {
    // getBatteryState 함수로 퍼센트에 맞는 상태를 가져옴
    const { stateMessage, stateColor } = getBatteryState(nextPercent);

    // 퍼센트 및 배터리 색상과 상태 메시지를 설정
    setPercent(nextPercent);
    setColor(stateColor);
    setMessage(stateMessage);
  }

  // 배터리 로그 기록 설정 함수
  function setBatteryLog(action, nextPercent) {
    // 기존 배열에 이전, 이후 배터리 퍼센트를 객체로 추가
    setLogDatas((prev) => [
      ...prev,
      {
        beforePercent: prePercent.current,
        afterPercent: nextPercent,
        text: action,
      },
    ]);
  }

  // 전원 종료 함수
  function powerOff() {
    // 타이머 초기화
    if (timerId.current !== null) {
      clearInterval(timerId.current);
      timerId.current = null;
    }
    // 전원 Off
    setIsOn(false);
  }

  // 전원 키기 함수
  function powerOn() {
    // 타이머 정리 후 타이머 설정
    powerOff();
    timerId.current = setInterval(() => {
      recentUseBattery.current();
    }, 1000);
    // 전원 On
    setIsOn(true);
  }

  // 전원 토글 함수
  function powerToggle() {
    // 전원이 꺼져 있으면 키고 아니면 종료
    if (!isOn) return powerOn();
    powerOff();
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
        <BatteryDisplay percent={percent} color={color} message={message} />

        {/* Battery action */}
        <BatteryActions
          percent={percent}
          onUse={useBattery}
          onCharge={chargeBattery}
        />

        {/* Battery footer */}
        <BatteryFooter
          onToggleLog={() => setLogVisible((prev) => !prev)}
          onReset={resetBattery}
        />

        {/* Battery power */}
        <BatteryPower
          isOn={isOn}
          disabled={percent === 0}
          onToggle={powerToggle}
        />

        {/* Battery record */}
        <BatteryRecord
          hidden={!logVisible}
          chargeCount={chargeCount.current}
          lastChargePercent={preChargePercent.current}
          logs={logDatas}
        />
      </div>
    </main>
  );
}
